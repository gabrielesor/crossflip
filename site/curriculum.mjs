import { boardAfter } from './game.mjs';

export const tiers = [
  { id: 'spark', end: 3 },
  { id: 'collector', end: 6 },
  { id: 'detective', end: 9 },
  { id: 'whisperer', end: 12 },
  { id: 'legend', end: 15 },
];

// Authored taps describe what each lesson isolates. The solver independently verifies the minimum.
export const curriculum = [
  ['center', 3, 1, [4]],
  ['edge', 3, 1, [1]],
  ['corner', 3, 1, [0]],
  ['overlap', 3, 2, [4, 5]],
  ['islands', 3, 2, [0, 8]],
  ['order', 3, 3, [0, 4, 8]],
  ['chase', 4, 3, [4, 11, 14]],
  ['pairs', 4, 4, [5, 6, 9, 10]],
  ['routes', 4, 4, [4, 10, 14, 15]],
  ['firstRow', 4, 5, [1, 5, 7, 10, 14]],
  ['transfer', 5, 5, [2, 6, 12, 16, 22]],
  ['repair', 5, 6, [0, 4, 7, 12, 19, 23]],
  ['rhythm', 5, 7, [1, 4, 7, 11, 13, 16, 22]],
  ['economy', 5, 8, [0, 3, 6, 9, 11, 17, 20, 24]],
  ['finale', 5, 9, [0, 2, 6, 8, 11, 13, 16, 20, 23]],
].map(([id, size, minimum, taps], index) => ({
  id, size, minimum, taps, index, start: boardAfter(size, 0, taps),
  tier: tiers.findIndex(tier => index < tier.end),
}));

export const getExercise = id => curriculum.find(exercise => exercise.id === id);
