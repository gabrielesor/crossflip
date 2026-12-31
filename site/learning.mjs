import { boardAfter } from './game.mjs';
import { curriculum, getExercise, tiers } from './curriculum.mjs';

export function readJourney(data, limit) {
  const games = {};
  const completed = {};
  let sequence = true;
  for (const exercise of curriculum) {
    const { id, size, minimum } = exercise;
    const moves = data?.games?.[id];
    if (sequence && Array.isArray(moves) && moves.length <= limit
      && moves.every(index => Number.isInteger(index) && index >= 0 && index < size * size)) {
      games[id] = moves;
    }
    const best = data?.completed?.[id];
    if (sequence && Number.isInteger(best) && best >= minimum && best <= limit) completed[id] = best;
    else if (sequence && games[id]?.length && !boardAfter(size, exercise.start, games[id])) {
      completed[id] = games[id].length;
    } else sequence = false;
  }
  const learning = { selected: curriculum[0].id, games, completed };
  const last = getExercise(data?.selected);
  if (last && isUnlocked(learning, last)) learning.selected = last.id;
  else learning.selected = nextUnfinished(learning)?.id ?? curriculum.at(-1).id;
  return learning;
}

export const countCompleted = learning => Object.keys(learning.completed).length;
export const nextUnfinished = learning => curriculum.find(exercise => !learning.completed[exercise.id]);
export const isUnlocked = (learning, exercise) => exercise.index <= countCompleted(learning);

export function selectExercise(learning, id) {
  const exercise = getExercise(id);
  if (!exercise || !isUnlocked(learning, exercise)) return false;
  learning.selected = id;
  return true;
}

export function recordExercise(learning, exercise) {
  const count = learning.games[exercise.id]?.length ?? 0;
  if (!count || !isUnlocked(learning, exercise) || boardAfter(exercise.size, exercise.start, learning.games[exercise.id])) return null;
  const previous = learning.completed[exercise.id];
  learning.completed[exercise.id] = Math.min(previous ?? Infinity, count);
  if (previous) return null;
  const milestone = tiers[exercise.tier];
  return exercise.index + 1 === milestone.end ? milestone.id : null;
}
