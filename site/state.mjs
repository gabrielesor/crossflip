import {
  SIZES, DIFFICULTIES, MODES, THEMES, DAILY_SIZE, DAILY_DIFFICULTY, boardAfter,
  dailyRandom, fullBoard, generate, solve, starter, utcDay,
} from './game.mjs';
import { languages } from './i18n.mjs';
import { readJourney } from './learning.mjs';

export const STORAGE_KEY = 'crossflip:player:2';
export const LEGACY_KEY = 'crossflip:player:1';
export const MAX_HISTORY = 5000;

const slot = (size, difficulty) => size + ':' + difficulty;
const standardDay = day => 'new:' + day;
const legacyDay = day => 'legacy:' + day;
const validDay = day => typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day)
  && Number.isFinite(Date.parse(day)) && utcDay(new Date(day)) === day;

function decode(serialized) {
  try {
    const data = JSON.parse(serialized);
    return data && typeof data === 'object' && !Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

function validPuzzle(puzzle, size) {
  return puzzle && Number.isInteger(puzzle.start) && puzzle.start > 0 && puzzle.start <= fullBoard(size)
    && solve(size, puzzle.start) !== null && Array.isArray(puzzle.moves)
    && puzzle.moves.length <= MAX_HISTORY
    && puzzle.moves.every(index => Number.isInteger(index) && index >= 0 && index < size * size);
}

function collectScores(record) {
  const scores = {};
  const format = /^(?:free:[2-5]:(?:easy|medium|hard)|daily:\d{4}-\d{2}-\d{2}:4:medium|legacyDaily):[1-9]\d{0,7}$/;
  for (const [key, best] of Object.entries(record ?? {})) {
    if (format.test(key) && Number.isInteger(best) && best > 0 && best <= MAX_HISTORY) scores[key] = best;
  }
  return scores;
}

function readModern(saved) {
  const state = {
    schema: 2,
    screen: saved?.screen === 'home' || !saved ? 'home' : 'play',
    learning: readJourney(saved?.learning, MAX_HISTORY),
    locale: languages.includes(saved?.locale) ? saved.locale : null,
    theme: THEMES.includes(saved?.theme) ? saved.theme : 'light',
    mode: MODES.includes(saved?.mode) ? saved.mode : 'free',
    free: {
      size: SIZES.includes(saved?.free?.size) ? saved.free.size : 3,
      difficulty: DIFFICULTIES.includes(saved?.free?.difficulty) ? saved.free.difficulty : 'easy',
    },
    puzzles: {},
    daily: { active: null, games: {} },
    best: collectScores(saved?.best),
  };
  for (const size of SIZES) {
    for (const difficulty of DIFFICULTIES) {
      const key = slot(size, difficulty);
      const puzzle = saved?.puzzles?.[key];
      if (validPuzzle(puzzle, size)) state.puzzles[key] = { start: puzzle.start, moves: puzzle.moves };
    }
  }
  for (const [key, puzzle] of Object.entries(saved?.daily?.games ?? {})) {
    if (!validDay(puzzle?.day)) continue;
    const legacy = key === legacyDay(puzzle.day) && puzzle.legacy === true;
    if (!(legacy || key === standardDay(puzzle.day))) continue;
    const size = legacy ? 5 : DAILY_SIZE;
    if (validPuzzle(puzzle, size)) {
      state.daily.games[key] = { start: puzzle.start, moves: puzzle.moves, day: puzzle.day, legacy };
    }
  }
  if (Object.hasOwn(state.daily.games, saved?.daily?.active)) state.daily.active = saved.daily.active;
  return state;
}

function migrateLegacy(state, legacy, importGames) {
  for (const [key, score] of Object.entries(legacy.best ?? {})) {
    const match = /^(easy|medium|hard|daily):([1-9]\d{0,7})$/.exec(key);
    if (!match || !Number.isInteger(score) || score <= 0 || score > MAX_HISTORY) continue;
    const [, mode, board] = match;
    const newKey = mode === 'daily' ? 'legacyDaily:' + board : 'free:5:' + mode + ':' + board;
    state.best[newKey] = Math.min(state.best[newKey] ?? Infinity, score);
  }
  if (!importGames) return state;
  state.screen = 'play';
  state.locale = languages.includes(legacy.locale) ? legacy.locale : null;
  state.mode = legacy.mode === 'daily' ? 'daily' : 'free';
  state.free = { size: 5, difficulty: DIFFICULTIES.includes(legacy.mode) ? legacy.mode : 'easy' };
  for (const difficulty of DIFFICULTIES) {
    const game = legacy.puzzles?.[difficulty];
    if (validPuzzle(game, 5)) state.puzzles[slot(5, difficulty)] = { start: game.start, moves: game.moves };
  }
  const game = legacy.puzzles?.daily;
  if (validDay(game?.day) && validPuzzle(game, 5)) {
    const key = legacyDay(game.day);
    state.daily.games[key] = { start: game.start, moves: game.moves, day: game.day, legacy: true };
    state.daily.active = key;
  }
  return state;
}

export function readState(serialized, legacySerialized) {
  const modern = decode(serialized);
  const legacy = decode(legacySerialized);
  const state = readModern(modern);
  return legacy ? migrateLegacy(state, legacy, !modern) : state;
}

export function freePuzzle(state) {
  const { size, difficulty } = state.free;
  const key = slot(size, difficulty);
  state.puzzles[key] ??= {
    start: size === 3 && difficulty === 'easy' ? starter : generate(size, difficulty),
    moves: [],
  };
  return state.puzzles[key];
}

export function freshFreePuzzle(state) {
  const { size, difficulty } = state.free;
  const key = slot(size, difficulty);
  state.puzzles[key] = { start: generate(size, difficulty, Math.random, state.puzzles[key]?.start), moves: [] };
}

export function dailyPuzzle(state, day = utcDay(), forceToday = false) {
  const active = state.daily.games[state.daily.active];
  if (active && !forceToday) {
    const size = active.legacy ? 5 : DAILY_SIZE;
    if (active.day === day || (active.moves.length && boardAfter(size, active.start, active.moves))) return active;
  }
  const key = standardDay(day);
  state.daily.games[key] ??= {
    start: generate(DAILY_SIZE, DAILY_DIFFICULTY, dailyRandom(day)),
    moves: [], day, legacy: false,
  };
  state.daily.active = key;
  return state.daily.games[key];
}

export function bestKey(state, puzzle) {
  if (state.mode === 'free') return 'free:' + slot(state.free.size, state.free.difficulty) + ':' + puzzle.start;
  if (puzzle.legacy) return 'legacyDaily:' + puzzle.start;
  return ['daily', puzzle.day, DAILY_SIZE, DAILY_DIFFICULTY, puzzle.start].join(':');
}

export function recordWin(state, puzzle) {
  const key = bestKey(state, puzzle);
  state.best[key] = Math.min(state.best[key] ?? Infinity, puzzle.moves.length);
}

export function recordEntries(state) {
  const legacyDates = new Map(Object.values(state.daily.games)
    .filter(puzzle => puzzle.legacy).map(puzzle => [puzzle.start, puzzle.day]));
  return Object.entries(state.best).map(([key, score]) => {
    const [mode, first, second, third] = key.split(':');
    if (mode === 'legacyDaily') return { mode: 'legacyDaily', day: legacyDates.get(Number(first)), size: 5, score };
    if (mode === 'daily') return { mode, day: first, size: Number(second), difficulty: third, score };
    return { mode, size: Number(first), difficulty: second, score };
  }).sort((left, right) => (right.day ?? '').localeCompare(left.day ?? '') || left.size - right.size
    || DIFFICULTIES.indexOf(left.difficulty) - DIFFICULTIES.indexOf(right.difficulty) || left.score - right.score);
}
