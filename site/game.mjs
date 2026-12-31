export const SIZES = [2, 3, 4, 5];
export const DIFFICULTIES = ['easy', 'medium', 'hard'];
export const MODES = ['free', 'daily', 'challenging'];
export const THEMES = ['light', 'dark', 'original', 'unicorn', 'terminal'];
export const DAILY_SIZE = 4;
export const DAILY_DIFFICULTY = 'medium';

export const bands = {
  2: { easy: [1, 1], medium: [2, 2], hard: [3, 4] },
  3: { easy: [1, 2], medium: [3, 4], hard: [5, 7] },
  4: { easy: [1, 2], medium: [3, 4], hard: [5, 7] },
  5: { easy: [1, 2], medium: [4, 6], hard: [7, 9] },
};

const crossLists = Object.fromEntries(SIZES.map(size => [
  size, Array.from({ length: size * size }, (_, index) => {
    const row = Math.floor(index / size);
    const column = index % size;
    let mask = 1 << index;
    if (row > 0) mask |= 1 << (index - size);
    if (row < size - 1) mask |= 1 << (index + size);
    if (column > 0) mask |= 1 << (index - 1);
    if (column < size - 1) mask |= 1 << (index + 1);
    return mask;
  }),
]));

export const crosses = size => crossLists[size];
export const fullBoard = size => (1 << (size * size)) - 1;

export function weight(mask) {
  let total = 0;
  while (mask) {
    mask &= mask - 1;
    total++;
  }
  return total;
}

export function solve(size, board) {
  const tiles = crosses(size);
  let best = null;
  let fewest = Infinity;
  // Enumerate first-row choices. Every lower-row tap is then forced by the light above.
  for (let first = 0; first < 1 << size; first++) {
    let remaining = board;
    let moves = first;
    for (let index = 0; index < size; index++) {
      if (first & (1 << index)) remaining ^= tiles[index];
    }
    for (let index = size; index < tiles.length; index++) {
      if (remaining & (1 << (index - size))) {
        remaining ^= tiles[index];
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

export function boardAfter(size, start, moves) {
  const tiles = crosses(size);
  return moves.reduce((board, index) => board ^ tiles[index], start);
}

export function applyMask(size, mask) {
  return crosses(size).reduce((board, cross, index) => (
    mask & (1 << index) ? board ^ cross : board
  ), 0);
}

export function dailyRandom(day) {
  let state = 2166136261;
  for (const character of 'daily-v2:' + day) {
    state = Math.imul(state ^ character.charCodeAt(0), 16777619);
  }
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function randomBoard(size, target, random) {
  const tiles = crosses(size).slice();
  let board = 0;
  for (let index = 0; index < target; index++) {
    const choice = index + Math.floor(random() * (tiles.length - index));
    [tiles[index], tiles[choice]] = [tiles[choice], tiles[index]];
    board ^= tiles[index];
  }
  return board;
}

export function generate(size, difficulty, random = Math.random, previous = 0) {
  const [minimum, maximum] = bands[size][difficulty];
  const target = minimum + Math.floor(random() * (maximum - minimum + 1));
  for (let attempt = 0; attempt < 48; attempt++) {
    const board = randomBoard(size, target, random);
    if (board !== previous && board && weight(solve(size, board)) === target) return board;
  }
  // With a repeating random source, enumerate fixed-count tap masks deterministically.
  for (let mask = (1 << minimum) - 1; mask <= fullBoard(size);) {
    const board = applyMask(size, mask);
    if (board !== previous && board && weight(solve(size, board)) === minimum) return board;
    const low = mask & -mask;
    const carry = mask + low;
    mask = carry | (((carry ^ mask) >>> 2) / low);
  }
  throw new Error('Empty difficulty band for grid size ' + size);
}

export const utcDay = (date = new Date()) => date.toISOString().slice(0, 10);
export const starter = crosses(3)[4];
