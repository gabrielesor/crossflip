import test from 'node:test';
import assert from 'node:assert/strict';
import { crosses, solve, generate, weight, starter, dailyRandom, boardAfter } from '../site/game.mjs';
import { detectLanguage, languages, translations, translate } from '../site/i18n.mjs';
import { bestKey, freshPuzzle, puzzleFor, readState, recordWin } from '../site/state.mjs';

function applyMask(board, mask) {
  return boardAfter(board, crosses.map((_, index) => index).filter(index => mask & (1 << index)));
}

test('corners, edges, and center flip their orthogonal cross only', () => {
  const mask = indices => indices.reduce((total, index) => total | 1 << index, 0);
  assert.equal(crosses[0], mask([0, 1, 5]));
  assert.equal(crosses[4], mask([3, 4, 9]));
  assert.equal(crosses[2], mask([1, 2, 3, 7]));
  assert.equal(crosses[12], mask([7, 11, 12, 13, 17]));
  assert.equal(crosses[24], mask([19, 23, 24]));
  assert.equal(boardAfter(starter, [1, 1]), starter);
});

test('generated puzzles are solvable within their target minimum-move bands', () => {
  for (const [mode, [minimum, maximum]] of Object.entries({
    easy: [2, 3], medium: [4, 6], hard: [7, 9], daily: [6, 9],
  })) {
    const random = dailyRandom('2026-12-31');
    for (let index = 0; index < 250; index++) {
      const board = generate(mode, random);
      const solution = solve(board);
      assert.notEqual(solution, null);
      assert.equal(applyMask(board, solution), 0);
      assert.ok(weight(solution) >= minimum && weight(solution) <= maximum);
    }
    const fallback = generate(mode, () => 0, generate(mode, () => 0));
    assert.equal(applyMask(fallback, solve(fallback)), 0);
    assert.ok(weight(solve(fallback)) >= minimum);
  }
  assert.equal(solve(5), null);
  assert.equal(solve(0), 0);
  assert.equal(weight(solve(starter)), 3);
});

test('daily generation is shared by date and preserves an active puzzle at rollover', () => {
  const state = readState(null);
  state.mode = 'daily';
  const date = '2026-12-30';
  const next = '2026-12-31';
  const old = freshPuzzle('daily', 0, date);
  assert.deepEqual(old, freshPuzzle('daily', 0, date));
  assert.notEqual(old.start, freshPuzzle('daily', 0, next).start);
  state.puzzles.daily = { ...old, moves: [0] };
  assert.equal(puzzleFor(state, 'daily', next).day, date);
  state.puzzles.daily.moves = [];
  assert.equal(puzzleFor(state, 'daily', next).day, next);
});

test('saved progress and best score reload with validation', () => {
  const state = readState('invalid');
  state.locale = 'sl';
  state.puzzles.easy = { start: starter, moves: [7, 12, 17] };
  assert.equal(boardAfter(starter, state.puzzles.easy.moves), 0);
  recordWin(state, state.puzzles.easy);
  assert.equal(state.best[bestKey('easy', state.puzzles.easy)], 3);
  assert.deepEqual(readState(JSON.stringify(state)), state);
  state.puzzles.easy.moves.push(26);
  assert.equal(readState(JSON.stringify(state)).puzzles.easy, undefined);
});

test('locale detection, all translations and matching interpolation fields', () => {
  assert.deepEqual(languages, ['en', 'it', 'es', 'sl', 'zh', 'ko']);
  assert.equal(detectLanguage(['fr-CA', 'zh-TW']), 'zh');
  assert.equal(detectLanguage(['pt', 'ar']), 'en');
  assert.equal(detectLanguage(['IT-it', 'en']), 'it');
  for (const language of languages) {
    for (const [key, reference] of Object.entries(translations.en)) {
      const message = translations[language][key];
      assert.ok(message, language + ': ' + key);
      assert.deepEqual(message.match(/\{\w+\}/g), reference.match(/\{\w+\}/g));
    }
    assert.ok(!translate(language, 'cell', { row: 1, column: 5, state: translate(language, 'on') }).includes('{'));
  }
});
