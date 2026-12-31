import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { curriculum } from '../site/curriculum.mjs';
import { solve } from '../site/game.mjs';
import { VERSION } from '../site/version.mjs';

const require = createRequire(resolve(process.env.CROSSFLIP_BROWSER_TOOLS ?? '.', 'package.json'));
const { chromium, webkit, devices } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const url = process.argv[2] ?? 'http://127.0.0.1:4173/crossflip/';
const shots = process.env.CROSSFLIP_SCREENSHOTS;
const ready = page => page.waitForFunction(version => document.querySelector('#version')?.textContent === 'v' + version
  && Boolean(navigator.serviceWorker.controller), VERSION);

async function shot(page, name) {
  if (!shots) return;
  await mkdir(shots, { recursive: true });
  await page.screenshot({ path: join(shots, name + '.png'), fullPage: true, animations: 'disabled' });
}

async function accessibility(page) {
  const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  assert.deepEqual(report.violations.map(item => [item.id, item.nodes.map(node => node.target)]), []);
}

async function recovery(page) {
  for (const [from, to] of [['zh', 'it'], ['zh', 'en'], ['ko', 'it'], ['ko', 'en']]) {
    const selector = page.getByLabel('Language', { exact: true });
    await selector.selectOption(from);
    assert.ok(await selector.isVisible());
    assert.match(await selector.locator('option[value=' + to + ']').textContent(), /Italiano|English/);
    await selector.selectOption(to);
    assert.equal(await page.locator('html').getAttribute('lang'), to);
  }
}

async function traverse(name, engine, options) {
  const browser = await engine.launch(engine === chromium ? { channel: 'chrome' } : {});
  try {
    const context = await browser.newContext(options);
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    assert.equal((await page.goto(url)).status(), 200);
    await ready(page);
    const game = mode => page.locator('[data-play=' + mode + ']').click();
    const cells = page.locator('#board button');
    const lights = () => page.locator('#board button[aria-pressed=true]').count();
    await recovery(page);
    if (engine === chromium) await accessibility(page);
    await shot(page, name + '-home');
    await game('free');
    await cells.nth(4).click();
    assert.equal(await page.locator('#celebration').getAttribute('data-level'), 'win');
    assert.equal(await page.locator('#celebration').isVisible(), true);
    await page.locator('#home').click();
    await game('daily');
    const dailyBoard = await cells.evaluateAll(items => items.reduce(
      (mask, item, index) => item.getAttribute('aria-pressed') === 'true' ? mask | (1 << index) : mask, 0,
    ));
    const solution = solve(4, dailyBoard);
    assert.notEqual(solution, null);
    for (let index = 0; index < 16; index++) {
      if (solution & (1 << index)) await cells.nth(index).click();
    }
    assert.equal(await lights(), 0);
    assert.equal(await page.locator('#celebration').isVisible(), true);
    assert.equal(await page.locator('#celebration').getAttribute('data-level'), 'win');
    await page.locator('#home').click();
    await game('challenging');
    await recovery(page);
    for (const theme of ['light', 'dark', 'original', 'unicorn', 'terminal']) {
      await page.locator('#theme').selectOption(theme);
      if (engine === chromium) await accessibility(page);
    }
    await page.locator('#theme').selectOption(name === 'mobile' ? 'unicorn' : 'light');
    await shot(page, name + '-challenge');
    await page.locator('#hint').click();
    assert.match(await page.locator('#status').textContent(), /Trace the cross/);
    assert.equal(await page.locator('#board .is-hint').count(), 0);
    await page.locator('#hint').click();
    assert.match(await page.locator('#status').textContent(), /row 2/);
    assert.equal(await page.locator('#board .is-hint').count(), 0);
    await page.locator('#hint').click();
    assert.equal(await page.locator('#board .is-hint').count(), 1);
    for (const exercise of curriculum) {
      assert.equal(await cells.count(), exercise.size ** 2);
      assert.match(await page.locator('#exercise-title').textContent(), new RegExp('Exercise ' + (exercise.index + 1) + ':'));
      assert.ok((await page.locator('#exercise-context').textContent()).length > 20);
      for (const [index, cell] of exercise.taps.entries()) {
        await cells.nth(cell).click();
        if (exercise.index === 6 && index === 0) {
          await page.locator('#home').click();
          await game('challenging');
          assert.equal(await page.locator('#moves').textContent(), '1');
          await context.setOffline(true);
          await page.reload();
          await ready(page);
          assert.equal(await page.locator('#moves').textContent(), '1');
        }
      }
      assert.equal(await lights(), 0);
      assert.equal(await page.locator('#celebration').isVisible(), true);
      assert.equal(await page.locator('#celebration').getAttribute('data-level'), (exercise.index + 1) % 3 === 0 ? 'milestone' : 'win');
      assert.equal(await page.locator('#journey-progress').evaluate(node => node.value), exercise.index + 1);
      if (exercise.index === 2 || exercise.index === 14) {
        await shot(page, name + (exercise.index === 2 ? '-badge' : '-finale'));
      }
      if (exercise.index < curriculum.length - 1) await page.locator('#next-exercise').click();
    }
    assert.equal(await page.locator('#journey-tiers [data-earned=true]').count(), 5);
    await page.locator('#journey-details summary').click();
    await page.locator('[data-exercise=center]').click();
    assert.equal(await page.locator('#moves').textContent(), '1');
    await page.locator('#reset').click();
    assert.equal(await page.locator('#journey-progress').evaluate(node => node.value), 15);
    await cells.nth(4).click();
    assert.equal(await page.locator('#celebration').getAttribute('data-level'), 'win');
    await page.reload();
    await ready(page);
    assert.equal(await page.locator('#journey-progress').evaluate(node => node.value), 15);
    await page.locator('#journey-details summary').click();
    await page.locator('#reset-journey').click();
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#journey-progress').evaluate(node => node.value), 15);
    await page.locator('#reset-journey').click();
    await page.locator('#confirm-journey-reset').click();
    assert.equal(await page.locator('#journey-progress').evaluate(node => node.value), 0);
    await page.locator('#home').click();
    await game('free');
    assert.equal(await page.locator('#best').textContent(), '1');
    assert.deepEqual(errors, []);
    console.log(name + ': all 15 exercises, five tiers, theme scans, language recovery, saved play, offline, three celebrations and confirmed reset passed.');
  } finally { await browser.close(); }
}

await Promise.all([
  traverse('desktop', chromium, { viewport: { width: 1440, height: 900 } }),
  traverse('mobile', chromium, { ...devices['Pixel 7'], viewport: { width: 320, height: 680 }, reducedMotion: 'reduce' }),
  traverse('webkit', webkit, { ...devices['iPhone 13'] }),
]);
