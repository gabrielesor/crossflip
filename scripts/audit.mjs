import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { VERSION } from '../site/version.mjs';
import { languages, translations } from '../site/i18n.mjs';

const root = new URL('../site/', import.meta.url);
const publicFiles = [
  '.nojekyll', 'app.mjs', 'assets/unicorn.webp', 'curriculum.mjs', 'game.mjs', 'i18n.mjs', 'icons/icon-180.png', 'icons/icon-192.png',
  'icons/icon-512.png', 'icons/icon-maskable.png', 'index.html', 'learning.mjs', 'manifest.webmanifest', 'state.mjs',
  'styles.css', 'sw.js', 'teacher-copy.mjs', 'version.mjs',
];

async function list(directory, prefix = '') {
  const entries = await readdir(directory, { withFileTypes: true });
  const result = [];
  for (const entry of entries) {
    const path = prefix + entry.name;
    assert.ok(entry.isDirectory() || entry.isFile(), 'Unexpected public file type');
    if (entry.isDirectory()) result.push(...await list(new URL(path + '/', root), path + '/'));
    else result.push(path);
  }
  return result.sort();
}

assert.deepEqual(await list(root), publicFiles);
const credentialPatterns = /(?:github_pat_[A-Za-z0-9_]{20,}|gh[pousr]_[A-Za-z0-9]{20,}|-----BEGIN (?:OPENSSH |RSA |EC )?PRIVATE KEY-----)/;
const worker = await readFile(new URL('sw.js', root), 'utf8');
assert.ok(worker.includes("const VERSION = '" + VERSION + "';"));
for (const path of publicFiles) {
  const content = await readFile(new URL(path, root));
  assert.ok(!credentialPatterns.test(content.toString()), 'Credential-like bytes in public payload');
  if (process.env.GH_TOKEN) assert.ok(!content.includes(process.env.GH_TOKEN), 'Environment token in public payload');
  if (!['.nojekyll', 'sw.js'].includes(path)) assert.ok(worker.includes("'" + path + "'"), path + ' absent from offline cache');
}

const index = await readFile(new URL('index.html', root), 'utf8');
for (const [, key] of index.matchAll(/data-i18n(?:-aria)?="(\w+)"/g)) {
  for (const locale of languages) assert.ok(translations[locale][key], locale + ':' + key);
}
const manifest = JSON.parse(await readFile(new URL('manifest.webmanifest', root), 'utf8'));
assert.equal(manifest.id, './');
assert.equal(manifest.start_url, './');
assert.equal(manifest.scope, './');
assert.equal(manifest.display, 'standalone');
const iconSizes = [];
for (const icon of manifest.icons) {
  const png = await readFile(new URL(icon.src, root));
  const size = png.readUInt32BE(16);
  assert.equal(png.readUInt32BE(20), size);
  assert.equal(icon.sizes, size + 'x' + size);
  iconSizes.push(size);
}
assert.ok(iconSizes.includes(192) && iconSizes.includes(512));
assert.ok(manifest.icons.some(icon => icon.purpose === 'maskable'));
console.log('Public artifact, version, offline shell, translations, icons and secrets checks passed.');
