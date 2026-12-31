export const SIZE = 5;
export const COUNT = SIZE * SIZE;
export const MODES = ['easy', 'medium', 'hard', 'daily'];
export const FULL = (1 << COUNT) - 1;

export const crosses = Array.from({ length: COUNT }, (_, index) => {
  const row = Math.floor(index / SIZE);
  const column = index % SIZE;
  let mask = 1 << index;
  if (row > 0) mask |= 1 << (index - SIZE);
  if (row < SIZE - 1) mask |= 1 << (index + SIZE);
  if (column > 0) mask |= 1 << (index - 1);
  if (column < SIZE - 1) mask |= 1 << (index + 1);
  return mask;
});

export function weight(mask) {
  let total = 0;
  while (mask) {
    mask &= mask - 1;
    total++;
  }
  return total;
}

export function solve(board) {
  let best = null;
  let fewest = Infinity;
  // Each choice for the first row forces every subsequent move.
  for (let first = 0; first < 1 << SIZE; first++) {
    let remaining = board;
    let moves = first;
    for (let index = 0; index < SIZE; index++) {
      if (first & (1 << index)) remaining ^= crosses[index];
    }
    for (let index = SIZE; index < COUNT; index++) {
      if (remaining & (1 << (index - SIZE))) {
        remaining ^= crosses[index];
        moves |= 1 << index;
      }
    }
    if (!remaining) {
      const length = weight(moves);
      if (length < fewest) {
        best = moves;
        fewest = length;
      }
    }
  }
  return best;
}

export function dailyRandom(day) {
  let state = 2166136261;
  for (const character of day) {
    state = Math.imul(state ^ character.charCodeAt(0), 16777619);
  }
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function generate(mode, random = Math.random, previous = 0) {
  const [minimum, maximum] = {
    easy: [2, 3], medium: [4, 6], hard: [7, 9], daily: [6, 9],
  }[mode];
  const target = minimum + Math.floor(random() * (maximum - minimum + 1));
  for (let attempt = 0; attempt < 100; attempt++) {
    const cells = crosses.slice();
    let board = 0;
    for (let index = 0; index < target; index++) {
      const choice = index + Math.floor(random() * (COUNT - index));
      [cells[index], cells[choice]] = [cells[choice], cells[index]];
      board ^= cells[index];
    }
    if (board !== previous && weight(solve(board)) === target) return board;
  }
  return { easy: 412103, medium: 928475, hard: 3941050, daily: 3941050 }[mode];
}

export function boardAfter(start, moves) {
  return moves.reduce((board, index) => board ^ crosses[index], start);
}

export const utcDay = (date = new Date()) => date.toISOString().slice(0, 10);
export const starter = crosses[7] ^ crosses[12] ^ crosses[17];
