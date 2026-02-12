import { SIZE, EMPTY_TILE } from "./constants";

export function isSolvable(array) {
  let inversions = 0;
  for (let i = 0; i < array.length; i++)
    for (let j = i + 1; j < array.length; j++)
      if (array[i] && array[j] && array[i] > array[j]) inversions++;
  return inversions % 2 === 0;
}

export function shuffle(array) {
  let shuffled;
  do {
    shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
  } while (!isSolvable(shuffled));
  return shuffled;
}

export function createBoard(tiles) {
  const board = [];
  for (let i = 0; i < SIZE; i++)
    board.push(tiles.slice(i * SIZE, (i + 1) * SIZE));
  return board;
}

export function findEmpty(board) {
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++)
      if (board[r][c] === EMPTY_TILE) return { r, c };
}

export function canMove(tileR, tileC, emptyR, emptyC) {
  return (
    (tileR === emptyR && Math.abs(tileC - emptyC) === 1) ||
    (tileC === emptyC && Math.abs(tileR - emptyR) === 1)
  );
}

export function isSolved(board) {
  let expected = 1;
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++) {
      if (r === SIZE - 1 && c === SIZE - 1) {
        if (board[r][c] !== EMPTY_TILE) return false;
      } else {
        if (board[r][c] !== expected) return false;
        expected++;
      }
    }
  return true;
}

export function boardToString(board) {
  return board.map((row) => row.join(",")).join("|");
}

export function copyBoard(board) {
  return board.map((row) => [...row]);
}

// BFS solver — returns an array of { from, to } move objects, or null
export function findSolution(initialBoard) {
  const target = boardToString([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 0],
  ]);
  const queue = [{ board: copyBoard(initialBoard), moves: [] }];
  const visited = new Set([boardToString(initialBoard)]);

  while (queue.length > 0) {
    const { board, moves } = queue.shift();

    if (boardToString(board) === target) return moves;

    const ep = findEmpty(board);
    const directions = [
      { dr: -1, dc: 0 },
      { dr: 1, dc: 0 },
      { dr: 0, dc: -1 },
      { dr: 0, dc: 1 },
    ];

    for (const { dr, dc } of directions) {
      const nr = ep.r + dr;
      const nc = ep.c + dc;

      if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) {
        const nb = copyBoard(board);
        [nb[ep.r][ep.c], nb[nr][nc]] = [nb[nr][nc], nb[ep.r][ep.c]];

        const key = boardToString(nb);
        if (!visited.has(key)) {
          visited.add(key);
          queue.push({
            board: nb,
            moves: [...moves, { from: ep, to: { r: nr, c: nc } }],
          });
        }
      }
    }
  }

  return null;
}
