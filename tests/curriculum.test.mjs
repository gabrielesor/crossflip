import test from 'node:test';
import assert from 'node:assert/strict';
import { applyMask, boardAfter, solve, weight, starter } from '../site/game.mjs';
import { curriculum, tiers } from '../site/curriculum.mjs';
import { isUnlocked, nextUnfinished, readJourney, recordExercise, selectExercise } from '../site/learning.mjs';
import { readState, MAX_HISTORY } from '../site/state.mjs';

test('authored boards are unique and have the stated nondecreasing exact minimum', () => {
  const unique = new Set();
  for (const [index, exercise] of curriculum.entries()) {
    const { id, size, minimum, start, taps } = exercise;
    const key = size + ':' + start;
    assert.ok(!unique.has(key), id);
    unique.add(key);
    assert.ok(minimum >= (curriculum[index - 1]?.minimum ?? 0));
    assert.ok(minimum <= (curriculum[index - 1]?.minimum ?? 0) + 1);
    assert.equal(weight(solve(size, start)), minimum, id);
    assert.equal(boardAfter(size, start, taps), 0, id);
  }
  assert.equal(curriculum[0].start, starter);
  assert.deepEqual([curriculum.at(-1).size, curriculum.at(-1).minimum], [5, 9]);
  const routes = curriculum.find(exercise => exercise.id === 'routes');
  let shortest = 0;
  for (let mask = 1; mask < 1 << 16; mask++) {
    if (weight(mask) === routes.minimum && applyMask(4, mask) === routes.start) shortest++;
  }
  assert.equal(shortest, 2);
});

test('each exercise unlocks its successor, and only first completions earn milestones', () => {
  let learning = readJourney(null, MAX_HISTORY);
  const milestones = [];
  for (const [index, exercise] of curriculum.entries()) {
    assert.equal(nextUnfinished(learning)?.id, exercise.id);
    assert.equal(selectExercise(learning, exercise.id), true);
    if (curriculum[index + 1]) assert.equal(isUnlocked(learning, curriculum[index + 1]), false);
    learning.games[exercise.id] = exercise.taps.slice();
    const milestone = recordExercise(learning, exercise);
    if (milestone) milestones.push(milestone);
    assert.equal(recordExercise(learning, exercise), null);
    assert.deepEqual(readJourney(JSON.parse(JSON.stringify(learning)), MAX_HISTORY), learning);
  }
  assert.deepEqual(milestones, tiers.map(tier => tier.id));
  assert.equal(nextUnfinished(learning), undefined);
  assert.equal(selectExercise(learning, curriculum[0].id), true);
  learning.games[learning.selected] = [];
  assert.equal(learning.completed[learning.selected], 1);
});

test('2.0 data remains intact when navigation and curriculum defaults are added', () => {
  const v2 = { schema: 2, locale: 'ko', theme: 'unicorn', mode: 'free', free: { size: 3, difficulty: 'easy' },
    puzzles: { '3:easy': { start: starter, moves: [0] } }, daily: { active: null, games: {} },
    best: { ['free:3:easy:' + starter]: 1 } };
  const migrated = readState(JSON.stringify(v2));
  for (const [key, value] of Object.entries(v2)) assert.deepEqual(migrated[key], value, key);
  assert.equal(migrated.screen, 'play');
  assert.equal(readState(null).screen, 'home');
  assert.deepEqual(readJourney({ selected: 'finale', completed: { finale: 9 }, games: { center: [23] } }, MAX_HISTORY),
    readJourney(null, MAX_HISTORY));
});
