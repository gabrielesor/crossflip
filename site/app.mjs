import { SIZE, COUNT, boardAfter, solve, utcDay, weight } from './game.mjs';
import { detectLanguage, translate } from './i18n.mjs';
import { STORAGE_KEY, MAX_HISTORY, readState, puzzleFor, freshPuzzle, bestKey, recordWin } from './state.mjs';
import { VERSION } from './version.mjs';

const element = id => document.getElementById(id);
let serialized = null;
try { serialized = localStorage.getItem(STORAGE_KEY); } catch {
  // The game remains playable when browser storage is blocked.
}
const state = readState(serialized);
const browserLanguage = detectLanguage(navigator.languages?.length ? navigator.languages : [navigator.language || 'en']);
const locale = () => state.locale ?? browserLanguage;
const t = (key, values) => translate(locale(), key, values);
const number = value => new Intl.NumberFormat(locale()).format(value);
const puzzle = () => state.puzzles[state.mode];
state.puzzles[state.mode] = puzzleFor(state, state.mode);
let hint = null;
let announcement = null;
let installPrompt;

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {
    // Storage access can be disabled or full.
  }
}

function installGuidance() {
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return 'installed';
  const userAgent = navigator.userAgent;
  if (/iPad|iPhone|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && navigator.maxTouchPoints > 1)) return 'installApple';
  return /Android/.test(userAgent) ? 'installAndroid' : 'installDesktop';
}

function localize() {
  document.documentElement.lang = locale() === 'zh' ? 'zh-Hans' : locale();
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
  document.querySelectorAll('[data-i18n-aria]').forEach(node => {
    node.setAttribute('aria-label', t(node.dataset.i18nAria));
  });
  document.querySelector('meta[name=description]').content = t('description');
  element('install-guidance').textContent = t(installGuidance());
  element('language').value = locale();
}

function coordinates(index) {
  return { row: Math.floor(index / SIZE) + 1, column: index % SIZE + 1 };
}

const board = element('board');
const cells = Array.from({ length: COUNT }, (_, index) => {
  const cell = document.createElement('button');
  cell.type = 'button';
  cell.addEventListener('click', () => move(index));
  cell.addEventListener('keydown', event => {
    const { row, column } = coordinates(index);
    const next = {
      ArrowUp: row > 1 ? index - SIZE : index,
      ArrowDown: row < SIZE ? index + SIZE : index,
      ArrowLeft: column > 1 ? index - 1 : index,
      ArrowRight: column < SIZE ? index + 1 : index,
      Home: index - column + 1,
      End: index - column + SIZE,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    cells[next].focus();
  });
  board.append(cell);
  return cell;
});

function render() {
  const { start, moves, day } = puzzle();
  const lights = boardAfter(start, moves);
  cells.forEach((cell, index) => {
    const isOn = Boolean(lights & (1 << index));
    cell.setAttribute('aria-pressed', String(isOn));
    cell.setAttribute('aria-label', t('cell', { ...coordinates(index), state: t(isOn ? 'on' : 'off') }));
    cell.setAttribute('aria-disabled', String(!lights || moves.length >= MAX_HISTORY));
    cell.classList.toggle('is-hint', index === hint);
  });
  const best = state.best[bestKey(state.mode, puzzle())];
  element('mode').value = state.mode;
  element('moves').textContent = number(moves.length);
  element('best').textContent = best === undefined ? '—' : number(best);
  element('undo').disabled = moves.length === 0;
  element('reset').disabled = moves.length === 0;
  element('hint').disabled = !lights || moves.length >= MAX_HISTORY;
  element('new').disabled = state.mode === 'daily' && day === utcDay();
  element('daily-date').hidden = state.mode !== 'daily';
  if (day) element('daily-date').textContent = new Intl.DateTimeFormat(locale(), {
    dateStyle: 'medium', timeZone: 'UTC',
  }).format(new Date(day));
  element('status').textContent = announcement
    ? t(announcement.key, announcement.values)
    : lights ? t('gameStatus', { count: weight(lights) }) : t('win', { moves: moves.length });
}

function update(message) {
  announcement = message ? { key: message } : null;
  hint = null;
  save();
  render();
}

function move(index) {
  const active = puzzle();
  if (active.moves.length >= MAX_HISTORY || !boardAfter(active.start, active.moves)) return;
  active.moves.push(index);
  if (!boardAfter(active.start, active.moves)) recordWin(state, active);
  update();
}

element('language').addEventListener('change', event => {
  state.locale = event.currentTarget.value;
  localize();
  save();
  render();
});
element('mode').addEventListener('change', event => {
  const next = event.currentTarget.value;
  state.puzzles[next] = puzzleFor(state, next);
  state.mode = next;
  update();
});
element('new').addEventListener('click', () => {
  if (state.mode === 'daily' && puzzle().day === utcDay()) return;
  state.puzzles[state.mode] = freshPuzzle(state.mode, puzzle().start);
  update(state.mode === 'daily' ? 'dailyStatus' : 'newStatus');
});
element('reset').addEventListener('click', () => {
  puzzle().moves = [];
  update('resetStatus');
});
element('undo').addEventListener('click', () => {
  puzzle().moves.pop();
  update('undoStatus');
});
element('hint').addEventListener('click', () => {
  const { start, moves } = puzzle();
  const solution = solve(boardAfter(start, moves));
  if (!solution) return;
  hint = 31 - Math.clz32(solution & -solution);
  announcement = { key: 'hintStatus', values: coordinates(hint) };
  render();
});
element('help').addEventListener('click', () => {
  element('install-guidance').textContent = t(installGuidance());
  element('help-dialog').showModal();
});
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
  element('install').hidden = false;
});
element('install').addEventListener('click', async () => {
  if (!installPrompt) return;
  const prompt = installPrompt;
  installPrompt = null;
  element('install').hidden = true;
  try { await prompt.prompt(); } catch { /* The platform-specific steps remain visible. */ }
});
window.addEventListener('appinstalled', () => {
  element('install').hidden = true;
  element('install-guidance').textContent = t('installed');
});

element('version').textContent = 'v' + VERSION;
localize();
save();
render();

if ('serviceWorker' in navigator) {
  const banner = element('update');
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloading) location.reload();
    else banner.hidden = true;
  });
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(registration => {
    const showWaiting = () => {
      banner.hidden = !registration.waiting || !navigator.serviceWorker.controller;
    };
    const check = () => {
      if (navigator.onLine && document.visibilityState === 'visible') registration.update().catch(() => {});
    };
    showWaiting();
    registration.addEventListener('updatefound', () => {
      const installing = registration.installing;
      installing?.addEventListener('statechange', showWaiting);
    });
    banner.addEventListener('click', () => {
      if (!registration.waiting || reloading) return;
      save();
      reloading = true;
      banner.disabled = true;
      registration.waiting.postMessage({ type: 'ACTIVATE_UPDATE' });
      setTimeout(() => {
        if (!reloading) return;
        reloading = false;
        banner.disabled = false;
        announcement = { key: 'updateError' };
        render();
      }, 10000);
    });
    window.addEventListener('online', check);
    document.addEventListener('visibilitychange', check);
    setInterval(check, 5 * 60 * 1000);
  }).catch(() => {
    // Online gameplay is independent of service worker registration.
  });
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && state.mode === 'daily') render();
});
setInterval(() => {
  if (state.mode === 'daily') element('new').disabled = puzzle().day === utcDay();
}, 30 * 1000);
