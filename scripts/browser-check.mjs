import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { bands, DIFFICULTIES, SIZES, THEMES, solve, weight } from '../site/game.mjs';
import { VERSION } from '../site/version.mjs';

const toolDirectory = process.env.CROSSFLIP_BROWSER_TOOLS ?? '.';
const require = createRequire(resolve(toolDirectory, 'package.json'));
const { chromium, devices, webkit } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const url = process.argv[2] ?? 'http://127.0.0.1:4173/crossflip/';
const version = process.argv[3] ?? VERSION;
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
  await page.screenshot({ path: join(screenshotDirectory, name + '.png'), fullPage: true, animations: 'disabled' });
}

async function boardMask(page) {
  return page.locator('#board button').evaluateAll(nodes => nodes.reduce(
    (mask, node, index) => node.getAttribute('aria-pressed') === 'true' ? mask | (1 << index) : mask, 0,
  ));
}

async function contrast(page) {
  const swatches = await page.evaluate(() => {
    const read = node => [
      getComputedStyle(node).backgroundColor, getComputedStyle(node, '::after').color,
    ];
    return [
      read(document.querySelector('#board button[aria-pressed=true]')),
      read(document.querySelector('#board button[aria-pressed=false]')),
    ];
  });
  const luminance = color => {
    const rgb = color.match(/[\d.]+/g).slice(0, 3).map(Number).map(value => value / 255)
      .map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
    return rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722;
  };
  return Math.min(...swatches.map(pair => {
    const [dark, light] = pair.map(luminance).sort((a, b) => a - b);
    return (light + .05) / (dark + .05);
  }));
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
    await page.locator('[data-play=free]').click();
    await assertFits(page);
    assert.equal(await page.locator('#language').inputValue(), 'en');
    assert.equal(await page.locator('#mode').inputValue(), 'free');
    assert.equal(await page.locator('#size').inputValue(), '3');
    assert.equal(await page.locator('#difficulty').inputValue(), 'easy');
    assert.equal(await page.locator('#theme').inputValue(), 'light');
    const cells = page.locator('#board button');
    assert.equal(await cells.count(), 9);
    const starter = await boardMask(page);
    assert.equal(weight(solve(3, starter)), 1);

    if (name !== 'ios') {
      const session = await context.newCDPSession(page);
      const { installabilityErrors } = await session.send('Page.getInstallabilityErrors');
      assert.deepEqual(installabilityErrors, []);
    }

    await cells.nth(4).click();
    assert.equal(await boardMask(page), 0);
    assert.equal(await page.locator('#best').textContent(), '1');
    await page.locator('#reset').click();
    assert.equal(await boardMask(page), starter);
    await cells.nth(0).focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await cells.nth(1).evaluate(cell => cell === document.activeElement), true);
    await page.keyboard.press('Space');
    assert.equal((await boardMask(page)) ^ starter, (1 << 0) | (1 << 1) | (1 << 2) | (1 << 4));
    await page.locator('#undo').click();
    assert.equal(await boardMask(page), starter);
    await page.locator('#hint').click();
    assert.equal(await cells.nth(4).evaluate(cell => cell.classList.contains('is-hint')), true);
    await cells.nth(0).click();
    const inProgress = await boardMask(page);

    let minContrast = Infinity;
    for (const theme of THEMES) {
      await page.locator('#theme').selectOption(theme);
      assert.equal(await page.locator('html').getAttribute('data-theme'), theme);
      assert.equal(await boardMask(page), inProgress);
      assert.equal(await page.locator('#moves').textContent(), '1');
      await assertFits(page);
      minContrast = Math.min(minContrast, await contrast(page));
      if (name !== 'ios') {
        const result = await new AxeBuilder({ page }).withTags(standard).analyze();
        assert.deepEqual(result.violations.map(item => ({
          id: item.id, nodes: item.nodes.map(node => [node.target, node.failureSummary]),
        })), [], name + ': ' + theme);
      }
      if (name === 'desktop' || theme === 'unicorn' || theme === 'light') {
        await saveScreenshot(page, name + '-' + theme);
      }
    }
    assert.ok(minContrast >= 4.5, 'Insufficient tile-symbol contrast');
    await page.locator('#theme').selectOption('unicorn');
    const mascot = await page.locator('.mascot').evaluate(node => getComputedStyle(node).backgroundImage);
    assert.match(mascot, /unicorn\.webp/);
    await page.reload();
    await assertReady(page);
    assert.equal(await page.locator('#theme').inputValue(), 'unicorn');
    assert.equal(await boardMask(page), inProgress);

    for (const size of SIZES) {
      await page.locator('#size').selectOption(String(size));
      for (const difficulty of DIFFICULTIES) {
        await page.locator('#difficulty').selectOption(difficulty);
        assert.equal(await cells.count(), size * size);
        const exact = weight(solve(size, await boardMask(page)));
        const [minimum, maximum] = bands[size][difficulty];
        // The returning 3×3 Easy puzzle has an intentional in-progress move.
        if (size === 3 && difficulty === 'easy') assert.equal(await boardMask(page), inProgress);
        else assert.ok(exact >= minimum && exact <= maximum, size + ' ' + difficulty);
        await assertFits(page);
      }
    }

    await page.locator('#mode').selectOption('daily');
    assert.equal(await cells.count(), 16);
    assert.equal(await page.locator('#size').isVisible(), false);
    assert.equal(await page.locator('#difficulty').isVisible(), false);
    assert.match(await page.locator('#daily-desc').textContent(), /4×4.*Medium/);
    const dailyBoard = await boardMask(page);
    assert.ok([3, 4].includes(weight(solve(4, dailyBoard))));
    if (name === 'desktop') await saveScreenshot(page, name + '-daily');

    const names = ['en', 'it', 'es', 'sl', 'zh', 'ko'];
    for (const language of names) {
      await page.locator('#language').selectOption(language);
      assert.equal(await page.locator('html').getAttribute('lang'), language === 'zh' ? 'zh-Hans' : language);
      for (const field of ['language', 'mode', 'theme']) {
        assert.ok(await page.locator('#' + field).evaluate(control => control.labels[0].textContent.length > 0));
      }
      await assertFits(page);
    }
    await page.locator('#language').selectOption('en');
    await page.locator('#records').click();
    assert.equal(await page.locator('#records-list li').count(), 1);
    await page.locator('#close-records').click();
    await page.locator('#help').click();
    assert.equal(await page.locator('#help-dialog').isVisible(), true);
    const guide = await page.locator('#install-guidance').textContent();
    assert.match(guide, name === 'ios' ? /Safari/ : name === 'android' ? /Install app/ : /address bar/);
    await page.locator('#close-help').click();
    assert.equal(await page.locator('#help-dialog').isVisible(), false);

    await context.setOffline(true);
    await page.reload();
    await assertReady(page);
    assert.equal(await boardMask(page), dailyBoard);
    assert.equal(await page.locator('#theme').inputValue(), 'unicorn');
    const art = await page.evaluate(async () => (await fetch('assets/unicorn.webp')).ok);
    assert.equal(art, true);
    await cells.nth(0).click();
    assert.equal(await page.locator('#moves').textContent(), '1');
    await page.locator('#mode').selectOption('free');
    assert.equal(await page.locator('#size').inputValue(), '5');
    assert.equal(await page.locator('#difficulty').inputValue(), 'hard');
    assert.equal(await page.locator('#board button').count(), 25);
    await page.locator('#size').selectOption('3');
    await page.locator('#difficulty').selectOption('easy');
    assert.equal(await boardMask(page), inProgress);
    assert.deepEqual(errors, []);
    console.log(name + ': 12 Free combinations, Daily, five themes, six languages, records, keyboard, offline and install guidance passed; minimum tile-symbol contrast ' + minContrast.toFixed(2) + ':1.');
    return dailyBoard;
  } finally {
    await context.close();
    if (browser) await browser.close();
  }
}

const dailyBoards = await Promise.all([
  platform('desktop', { viewport: { width: 1440, height: 900 }, locale: 'fr-FR' }),
  platform('android', { ...devices['Pixel 7'], viewport: { width: 320, height: 740 }, locale: 'en-US' }),
  platform('ios', { ...devices['iPhone 13'], locale: 'en-US' }),
]);
assert.equal(new Set(dailyBoards).size, 1, 'Daily differs by platform');
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({ locale: 'it-IT' });
  await page.goto(url);
  assert.equal(await page.locator('#language').inputValue(), 'it');
  await page.locator('#language').selectOption('sl');
  await page.reload();
  assert.equal(await page.locator('#language').inputValue(), 'sl');
  console.log('Daily equality across profiles, automatic language detection and manual preference persistence passed.');
} finally {
  await browser.close();
}
