import { COUNT, FULL, MODES, boardAfter, dailyRandom, generate, solve, starter, utcDay } from './game.mjs';
import { languages } from './i18n.mjs';

export const STORAGE_KEY = 'crossflip:player:1';
export const MAX_HISTORY = 5000;

function validPuzzle(puzzle) {
  return puzzle && Number.isInteger(puzzle.start) && puzzle.start > 0 && puzzle.start <= FULL
    && solve(puzzle.start) !== null && Array.isArray(puzzle.moves)
    && puzzle.moves.length <= MAX_HISTORY
    && puzzle.moves.every(index => Number.isInteger(index) && index >= 0 && index < COUNT);
}

export function readState(serialized) {
  let saved;
  try { saved = JSON.parse(serialized); } catch { saved = null; }
  const state = {
    locale: languages.includes(saved?.locale) ? saved.locale : null,
    mode: MODES.includes(saved?.mode) ? saved.mode : 'easy',
    puzzles: {},
    best: {},
  };
  for (const mode of MODES) {
    const puzzle = saved?.puzzles?.[mode];
    if (!validPuzzle(puzzle)) continue;
    if (mode === 'daily' && !/^\d{4}-\d{2}-\d{2}$/.test(puzzle.day)) continue;
    if (mode === 'daily' && !Number.isFinite(Date.parse(puzzle.day))) continue;
    state.puzzles[mode] = puzzle;
  }
  for (const [key, best] of Object.entries(saved?.best ?? {}).slice(-100)) {
    if (/^(easy|medium|hard|daily):\d{1,8}$/.test(key) && Number.isInteger(best) && best > 0) {
      state.best[key] = best;
    }
  }
  return state;
}

export function puzzleFor(state, mode, day = utcDay()) {
  const existing = state.puzzles[mode];
  if (existing && (mode !== 'daily' || existing.day === day || (state.mode === 'daily' && boardAfter(existing.start, existing.moves) && existing.moves.length))) {
    return existing;
  }
  if (mode === 'daily') return freshPuzzle(mode, 0, day);
  return { start: mode === 'easy' ? starter : generate(mode), moves: [] };
}

export function freshPuzzle(mode, previous, day = utcDay()) {
  return mode === 'daily'
    ? { start: generate(mode, dailyRandom(day)), moves: [], day }
    : { start: generate(mode, Math.random, previous), moves: [] };
}

export function bestKey(mode, puzzle) {
  return mode + ':' + puzzle.start;
}

export function recordWin(state, puzzle) {
  const key = bestKey(state.mode, puzzle);
  const score = Math.min(state.best[key] ?? Infinity, puzzle.moves.length);
  delete state.best[key];
  state.best[key] = score;
  const keys = Object.keys(state.best);
  if (keys.length > 100) delete state.best[keys[0]];
}
