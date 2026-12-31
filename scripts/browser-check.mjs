import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';

const toolDirectory = process.env.CROSSFLIP_BROWSER_TOOLS ?? '.';
const require = createRequire(resolve(toolDirectory, 'package.json'));
const { chromium, devices, webkit } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const url = process.argv[2] ?? 'http://127.0.0.1:4173/crossflip/';
const version = process.argv[3] ?? '1.1.0';
const screenshotDirectory = process.env.CROSSFLIP_SCREENSHOTS;
const standard = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

async function assertReady(page) {
  await page.waitForFunction(value => document.querySelector('#version')?.textContent === 'v' + value, version);
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
}

async function assertFits(page) {
  const size = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    page: document.documentElement.scrollWidth,
    tile: document.querySelector('#board button').getBoundingClientRect().width,
  }));
  assert.ok(size.page <= size.viewport, 'Horizontal overflow');
  assert.ok(size.tile >= 44, 'Tile touch target is smaller than 44 CSS pixels');
}

async function saveScreenshot(page, name) {
  if (!screenshotDirectory) return;
  await mkdir(screenshotDirectory, { recursive: true });
  await page.screenshot({ path: join(screenshotDirectory, name + '.png'), fullPage: true });
}

async function platform(name, settings) {
  const browser = name === 'ios' ? await webkit.launch() : null;
  const context = browser
    ? await browser.newContext(settings)
    : await chromium.launchPersistentContext('', { ...settings, channel: 'chrome' });
  try {
    const page = context.pages()[0] ?? await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    assert.equal((await page.goto(url)).status(), 200);
    await assertReady(page);
    await assertFits(page);
    assert.equal(await page.locator('#board button').count(), 25);
    assert.equal(await page.locator('#language').inputValue(), 'en');
    await saveScreenshot(page, name);
    if (name !== 'ios') {
      const session = await context.newCDPSession(page);
      const { installabilityErrors } = await session.send('Page.getInstallabilityErrors');
      assert.deepEqual(installabilityErrors, []);
      const result = await new AxeBuilder({ page }).withTags(standard).analyze();
      assert.deepEqual(result.violations.map(item => item.id), []);
    }

    const cells = page.locator('#board button');
    const board = () => cells.evaluateAll(items => items.map(item => item.getAttribute('aria-pressed')));
    const initial = await board();
    await cells.nth(0).focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await cells.nth(1).evaluate(cell => cell === document.activeElement), true);
    await page.keyboard.press('Space');
    assert.deepEqual((await board()).flatMap((value, index) => value === initial[index] ? [] : [index]), [0, 1, 2, 6]);
    await page.locator('#undo').click();
    assert.deepEqual(await board(), initial);
    await page.locator('#hint').click();
    assert.equal(await page.locator('#board .is-hint').count(), 1);
    for (const index of [7, 12, 17]) await cells.nth(index).click();
    assert.equal(await page.locator('#board button[aria-pressed=true]').count(), 0);
    assert.equal(await page.locator('#best').textContent(), '3');
    await page.locator('#reset').click();
    assert.deepEqual(await board(), initial);
    for (const locale of ['en', 'it', 'es', 'sl', 'zh', 'ko']) {
      await page.locator('#language').selectOption(locale);
      assert.equal(await page.locator('html').getAttribute('lang'), locale === 'zh' ? 'zh-Hans' : locale);
      assert.ok(await page.locator('#language').evaluate(control => control.labels[0].textContent.length > 0));
      await assertFits(page);
    }
    await page.locator('#language').selectOption('en');
    await page.locator('#help').click();
    assert.equal(await page.locator('#help-dialog').isVisible(), true);
    const guide = await page.locator('#install-guidance').textContent();
    assert.match(guide, name === 'ios' ? /Safari/ : name === 'android' ? /Install app/ : /address bar/);
    await page.locator('#close-help').click();
    assert.equal(await page.locator('#help-dialog').isVisible(), false);
    for (const mode of ['medium', 'hard', 'daily']) {
      await page.locator('#mode').selectOption(mode);
      assert.ok(await page.locator('#board button[aria-pressed=true]').count() > 0);
    }
    assert.equal(await page.locator('#new').isDisabled(), true);
    await page.locator('#mode').selectOption('easy');
    await page.locator('#new').click();
    assert.notDeepEqual(await board(), initial);
    await context.setOffline(true);
    await page.reload();
    await assertReady(page);
    await cells.nth(0).click();
    assert.equal(await page.locator('#moves').textContent(), '1');
    assert.deepEqual(errors, []);
    console.log(name + ': responsive game, keyboard, localization, installation guidance and offline replay passed.');
  } finally {
    await context.close();
    if (browser) await browser.close();
  }
}

const chrome = () => chromium.launch({ channel: 'chrome' });
await Promise.all([
  platform('desktop', { viewport: { width: 1440, height: 900 }, locale: 'fr-FR' }),
  platform('android', { ...devices['Pixel 7'], viewport: { width: 320, height: 740 }, locale: 'en-US' }),
  platform('ios', { ...devices['iPhone 13'], locale: 'en-US' }),
]);
const browser = await chrome();
try {
  const page = await browser.newPage({ locale: 'it-IT' });
  await page.goto(url);
  assert.equal(await page.locator('#language').inputValue(), 'it');
  await page.locator('#language').selectOption('sl');
  await page.reload();
  assert.equal(await page.locator('#language').inputValue(), 'sl');
  console.log('Auto-detection and manual language persistence passed.');
} finally {
  await browser.close();
}
