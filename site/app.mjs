import { DAILY_SIZE, DAILY_DIFFICULTY, boardAfter, solve, starter, utcDay, weight } from './game.mjs';
import { detectLanguage, translate } from './i18n.mjs';
import {
  STORAGE_KEY, LEGACY_KEY, MAX_HISTORY, readState, freePuzzle, freshFreePuzzle,
  dailyPuzzle, bestKey, recordWin, recordEntries,
} from './state.mjs';
import { VERSION } from './version.mjs';

const element = id => document.getElementById(id);
function load(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

const state = readState(load(STORAGE_KEY), load(LEGACY_KEY));
const browserLanguage = detectLanguage(navigator.languages?.length ? navigator.languages : [navigator.language || 'en']);
const locale = () => state.locale ?? browserLanguage;
const t = (key, values) => translate(locale(), key, values);
const number = value => new Intl.NumberFormat(locale()).format(value);
const sizeLabel = size => number(size) + '×' + number(size);
const dateLabel = day => new Intl.DateTimeFormat(locale(), { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(day));
const puzzle = () => state.mode === 'free' ? freePuzzle(state) : (state.daily.games[state.daily.active] ?? dailyPuzzle(state));
const activeSize = active => state.mode === 'free' ? state.free.size : active.legacy ? 5 : DAILY_SIZE;

let hint = null;
let announcement = null;
let installPrompt;
let storageWarning = false;

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    storageWarning = false;
  } catch {
    storageWarning = true;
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
  document.querySelector('meta[name=description]').content = t('instructions');
  element('install-guidance').textContent = t(installGuidance());
  element('language').value = locale();
}

function coordinates(index, size) {
  return { row: Math.floor(index / size) + 1, column: index % size + 1 };
}

const board = element('board');
let cells = [];
function resizeBoard(size) {
  if (Number(board.dataset.size) === size && cells.length === size * size) return;
  board.dataset.size = size;
  cells = Array.from({ length: size * size }, (_, index) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.addEventListener('click', () => move(index, size));
    cell.addEventListener('keydown', event => {
      const { row, column } = coordinates(index, size);
      const next = {
        ArrowUp: row > 1 ? index - size : index,
        ArrowDown: row < size ? index + size : index,
        ArrowLeft: column > 1 ? index - 1 : index,
        ArrowRight: column < size ? index + 1 : index,
        Home: index - column + 1,
        End: index - column + size,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      cells[next].focus();
    });
    return cell;
  });
  board.replaceChildren(...cells);
}

function renderRecords() {
  const entries = recordEntries(state);
  element('records-empty').hidden = entries.length > 0;
  element('records-list').replaceChildren(...entries.map(entry => {
    const li = document.createElement('li');
    const key = { free: 'freeRecord', daily: 'dailyRecord', legacyDaily: 'legacyRecord' }[entry.mode];
    li.textContent = t(key, {
      size: sizeLabel(entry.size),
      difficulty: entry.difficulty ? t(entry.difficulty) : '',
      moves: entry.score,
      date: entry.day ? dateLabel(entry.day) : t('undated'),
    });
    return li;
  }));
}

function render() {
  const active = puzzle();
  const { start, moves, day } = active;
  const size = activeSize(active);
  const lights = boardAfter(size, start, moves);
  const free = state.mode === 'free';
  const best = state.best[bestKey(state, active)];
  const firstMove = free && size === 3 && start === starter && !moves.length && best === undefined;
  resizeBoard(size);
  board.classList.toggle('is-solved', !lights);
  cells.forEach((cell, index) => {
    const isOn = Boolean(lights & (1 << index));
    cell.setAttribute('aria-pressed', String(isOn));
    cell.setAttribute('aria-label', t('cell', { ...coordinates(index, size), state: t(isOn ? 'on' : 'off') }));
    cell.setAttribute('aria-disabled', String(!lights || moves.length >= MAX_HISTORY));
    cell.classList.toggle('is-hint', index === hint);
    const suggested = firstMove && index === 4;
    cell.classList.toggle('is-starter', suggested);
    if (suggested) cell.setAttribute('aria-describedby', 'status');
    else cell.removeAttribute('aria-describedby');
  });
  document.documentElement.dataset.theme = state.theme;
  element('theme-description').textContent = t(state.theme + 'Description');
  element('theme').value = state.theme;
  element('mode').value = state.mode;
  element('size').value = state.free.size;
  element('difficulty').value = state.free.difficulty;
  element('free-controls').hidden = !free;
  element('daily-info').hidden = free;
  element('moves').textContent = number(moves.length);
  element('best').textContent = best === undefined ? '—' : number(best);
  element('undo').disabled = moves.length === 0;
  element('reset').disabled = moves.length === 0;
  element('hint').disabled = !lights || moves.length >= MAX_HISTORY;
  element('new').hidden = !free;
  element('today').hidden = free || (!active.legacy && day === utcDay());
  if (!free) {
    element('daily-date').textContent = dateLabel(day);
    element('daily-desc').textContent = active.legacy ? t('legacyDescription') : t('dailyDescription', {
      size: sizeLabel(DAILY_SIZE), difficulty: t(DAILY_DIFFICULTY),
    });
  }
  let status = lights ? t('gameStatus', { count: weight(lights) }) : t('win', { moves: moves.length });
  if (firstMove) status = t('starterPrompt');
  if (announcement) status = t(announcement.key, announcement.values);
  if (storageWarning) status += ' ' + t('storageWarning');
  element('status').textContent = status;
}

function update(message) {
  announcement = message ? { key: message } : null;
  hint = null;
  puzzle();
  save();
  render();
}

function move(index, size) {
  const active = puzzle();
  if (size !== activeSize(active) || active.moves.length >= MAX_HISTORY || !boardAfter(size, active.start, active.moves)) return;
  active.moves.push(index);
  if (!boardAfter(size, active.start, active.moves)) recordWin(state, active);
  update();
}

element('language').addEventListener('change', event => {
  state.locale = event.currentTarget.value;
  localize();
  save();
  render();
});
element('theme').addEventListener('change', event => {
  state.theme = event.currentTarget.value;
  save();
  render();
});
element('mode').addEventListener('change', event => {
  state.mode = event.currentTarget.value;
  if (state.mode === 'daily') dailyPuzzle(state);
  update();
});
element('size').addEventListener('change', event => {
  state.free.size = Number(event.currentTarget.value);
  update();
});
element('difficulty').addEventListener('change', event => {
  state.free.difficulty = event.currentTarget.value;
  update();
});
element('new').addEventListener('click', () => {
  freshFreePuzzle(state);
  update('newStatus');
});
element('today').addEventListener('click', () => {
  dailyPuzzle(state, utcDay(), true);
  update('dailyStatus');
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
  const active = puzzle();
  const size = activeSize(active);
  const solution = solve(size, boardAfter(size, active.start, active.moves));
  if (!solution) return;
  hint = 31 - Math.clz32(solution & -solution);
  announcement = { key: 'hintStatus', values: coordinates(hint, size) };
  render();
});
element('records').addEventListener('click', () => {
  renderRecords();
  element('records-dialog').showModal();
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
  try { await prompt.prompt(); } catch { /* Keep platform steps available. */ }
});
window.addEventListener('appinstalled', () => {
  element('install').hidden = true;
  element('install-guidance').textContent = t('installed');
});

element('version').textContent = 'v' + VERSION;
localize();
if (state.mode === 'daily') dailyPuzzle(state);
update();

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
function refreshDay() {
  if (document.visibilityState !== 'visible' || state.mode !== 'daily') return;
  const active = puzzle();
  element('today').hidden = !active.legacy && active.day === utcDay();
}
document.addEventListener('visibilitychange', refreshDay);
setInterval(refreshDay, 30 * 1000);
