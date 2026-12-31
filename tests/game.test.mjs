import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SIZES, DIFFICULTIES, DAILY_SIZE, DAILY_DIFFICULTY, bands,
  crosses, solve, generate, weight, starter, dailyRandom, boardAfter, applyMask, fullBoard,
} from '../site/game.mjs';
import { detectLanguage, languages, translations, translate } from '../site/i18n.mjs';
import { bestKey, dailyPuzzle, freePuzzle, freshFreePuzzle, readState, recordEntries, recordWin } from '../site/state.mjs';

test('corner, edge and center flip their orthogonal cross only', () => {
  const mask = indices => indices.reduce((total, index) => total | 1 << index, 0);
  for (const size of SIZES) {
    assert.equal(crosses(size)[0], mask([0, 1, size]));
    assert.equal(crosses(size)[size - 1], mask([size - 2, size - 1, 2 * size - 1]));
    assert.equal(crosses(size).length, size * size);
  }
  assert.equal(crosses(5)[2], mask([1, 2, 3, 7]));
  assert.equal(crosses(5)[12], mask([7, 11, 12, 13, 17]));
  assert.equal(boardAfter(3, starter, [1, 1]), starter);
});

test('the 2×2, 3×3 and 4×4 solver agrees with independent exhaustive distance tables', () => {
  for (const size of [2, 3, 4]) {
    const distances = new Int8Array(fullBoard(size) + 1).fill(-1);
    distances[0] = 0;
    const queue = [0];
    for (let index = 0; index < queue.length; index++) {
      const board = queue[index];
      for (const cross of crosses(size)) {
        const next = board ^ cross;
        if (distances[next] !== -1) continue;
        distances[next] = distances[board] + 1;
        queue.push(next);
      }
    }
    for (let board = 0; board < distances.length; board++) {
      const solution = solve(size, board);
      if (distances[board] < 0) assert.equal(solution, null);
      else {
        assert.notEqual(solution, null);
        assert.equal(weight(solution), distances[board]);
        assert.equal(applyMask(size, solution), board);
      }
    }
    if (size === 2) assert.equal(Math.max(...distances), 4);
  }
});

test('2,400 generated puzzles have exact lengths within nonoverlapping difficulty bands', () => {
  for (const size of SIZES) {
    let lastMaximum = 0;
    for (const difficulty of DIFFICULTIES) {
      const [minimum, maximum] = bands[size][difficulty];
      assert.ok(minimum > lastMaximum);
      lastMaximum = maximum;
      const random = dailyRandom('quality:' + size + ':' + difficulty);
      let previous = 0;
      for (let index = 0; index < 200; index++) {
        const board = generate(size, difficulty, random, previous);
        const solution = solve(size, board);
        assert.notEqual(solution, null);
        assert.notEqual(board, previous);
        assert.equal(applyMask(size, solution), board);
        assert.ok(weight(solution) >= minimum && weight(solution) <= maximum);
        previous = board;
      }
      const repeat = generate(size, difficulty, () => 0);
      const fallback = generate(size, difficulty, () => 0, repeat);
      assert.notEqual(repeat, fallback);
      assert.ok(weight(solve(size, fallback)) >= minimum);
    }
  }
});

test('a fresh player lands on one-move 3×3, and Free slots are independent', () => {
  const state = readState(null);
  assert.deepEqual(state.free, { size: 3, difficulty: 'easy' });
  assert.equal(state.mode, 'free');
  assert.equal(state.theme, 'light');
  const first = freePuzzle(state);
  assert.equal(weight(solve(3, first.start)), 1);
  first.moves.push(4);
  assert.equal(boardAfter(3, first.start, first.moves), 0);
  recordWin(state, first);
  state.free.size = 2;
  const second = freePuzzle(state);
  assert.equal(second.moves.length, 0);
  state.free.difficulty = 'hard';
  assert.ok(weight(solve(2, freePuzzle(state).start)) > 2);
  state.free = { size: 3, difficulty: 'easy' };
  assert.deepEqual(freePuzzle(state), first);
  assert.equal(state.best[bestKey(state, first)], 1);
  freshFreePuzzle(state);
  assert.notEqual(freePuzzle(state).start, first.start);
});

test('Daily uses a fixed independent 4×4 Medium spec and preserves earlier game data', () => {
  const old = '2026-12-30';
  const next = '2026-12-31';
  const state = readState(null);
  state.mode = 'daily';
  state.free = { size: 2, difficulty: 'hard' };
  const shared = dailyPuzzle(state, old);
  assert.equal(DAILY_SIZE, 4);
  assert.equal(DAILY_DIFFICULTY, 'medium');
  assert.deepEqual(dailyPuzzle(readState(null), old), shared);
  assert.notEqual(dailyPuzzle(readState(null), next).start, shared.start);
  const distance = weight(solve(DAILY_SIZE, shared.start));
  assert.ok(distance === 3 || distance === 4);
  shared.moves.push(0);
  assert.equal(dailyPuzzle(state, next).day, old);
  assert.equal(dailyPuzzle(state, next, true).day, next);
  assert.deepEqual(state.daily.games['new:' + old].moves, [0]);
  assert.deepEqual(state.free, { size: 2, difficulty: 'hard' });
});

test('1.1.1 migration keeps 5×5 Free games, language, Daily session and historical scores', () => {
  const legacyGrid = boardAfter(5, 0, [7, 12, 17]);
  const legacyDaily = boardAfter(5, 0, [0, 2, 4, 6, 8, 10]);
  const raw = JSON.stringify({
    locale: 'sl', mode: 'daily',
    puzzles: { easy: { start: legacyGrid, moves: [7, 12] }, daily: { start: legacyDaily, moves: [0], day: '2026-12-31' } },
    best: { ['easy:' + legacyGrid]: 3, ['daily:' + legacyDaily]: 6, 'daily:7': 9, bogus: 1 },
  });
  const state = readState(null, raw);
  assert.equal(state.locale, 'sl');
  assert.equal(state.mode, 'daily');
  assert.deepEqual(state.free, { size: 5, difficulty: 'easy' });
  assert.deepEqual(freePuzzle(state).moves, [7, 12]);
  const saved = dailyPuzzle(state, '2026-12-31');
  assert.equal(saved.legacy, true);
  assert.deepEqual(saved.moves, [0]);
  assert.equal(state.best[bestKey(state, saved)], 6);
  assert.ok(recordEntries(state).some(record => record.mode === 'legacyDaily' && !record.day && record.score === 9));
  state.theme = 'unicorn';
  state.locale = 'it';
  assert.deepEqual(readState(JSON.stringify(state), raw), state);
  const today = dailyPuzzle(state, '2026-12-31', true);
  assert.equal(today.legacy, false);
  assert.ok(state.daily.games['legacy:2026-12-31']);
  assert.notEqual(bestKey(state, today), bestKey(state, saved));
});

test('invalid saved inputs are rejected and older scores never replace better modern scores', () => {
  const legacy = JSON.stringify({ locale: 'xx', mode: 'bogus', puzzles: { easy: { start: starter, moves: [45] } } });
  assert.equal(readState('invalid', legacy).puzzles['5:easy'], undefined);
  const state = readState(null);
  const game = freePuzzle(state);
  game.moves.push(4);
  recordWin(state, game);
  const legacyGrid = crosses(5)[0];
  state.best['free:5:easy:' + legacyGrid] = 2;
  const old = JSON.stringify({ best: { ['easy:' + legacyGrid]: 5 } });
  assert.deepEqual(readState(JSON.stringify(state), old), state);
});

test('locale detection and all six bundles retain corresponding interpolation fields', () => {
  assert.deepEqual(languages, ['en', 'it', 'es', 'sl', 'zh', 'ko']);
  assert.equal(detectLanguage(['fr-CA', 'zh-TW']), 'zh');
  assert.equal(detectLanguage(['pt', 'ar']), 'en');
  assert.equal(detectLanguage(['IT-it', 'en']), 'it');
  for (const language of languages) {
    for (const [key, reference] of Object.entries(translations.en)) {
      const message = translations[language][key];
      assert.ok(message, language + ': ' + key);
      assert.deepEqual((message.match(/\{\w+\}/g) ?? []).sort(), (reference.match(/\{\w+\}/g) ?? []).sort());
    }
    assert.ok(!translate(language, 'cell', { row: 1, column: 5, state: translate(language, 'on') }).includes('{'));
  }
});
