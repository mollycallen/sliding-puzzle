import { useState, useCallback } from "react";
import { SIZE } from "../utils/constants";
import {
  shuffle,
  createBoard,
  findEmpty,
  canMove,
  isSolved,
  copyBoard,
  findSolution,
} from "../utils/puzzleUtils";

export function usePuzzle() {
  // Seed the board immediately — no mount effect needed
  const [board, setBoard] = useState(() =>
    createBoard(shuffle([...Array(SIZE * SIZE).keys()])),
  );
  const [solved, setSolved] = useState(false);
  const [solving, setSolving] = useState(false);
  const [highlightedTile, setHighlightedTile] = useState(null);

  const initBoard = useCallback(() => {
    setBoard(createBoard(shuffle([...Array(SIZE * SIZE).keys()])));
    setSolved(false);
    setSolving(false);
    setHighlightedTile(null);
  }, []);

  // Attempts to move the tile at (r, c). Returns true if the move solved the puzzle.
  const moveTile = useCallback(
    (r, c) => {
      if (solved || solving) return false;

      const emptyPos = findEmpty(board);
      if (!canMove(r, c, emptyPos.r, emptyPos.c)) return false;

      const newBoard = copyBoard(board);
      [newBoard[emptyPos.r][emptyPos.c], newBoard[r][c]] = [
        newBoard[r][c],
        newBoard[emptyPos.r][emptyPos.c],
      ];
      setBoard(newBoard);

      if (isSolved(newBoard)) {
        setSolved(true);
        return true;
      }
      return false;
    },
    [board, solved, solving],
  );

  // Runs the BFS solver and animates each move
  const autoSolve = useCallback(async () => {
    if (solved || solving) return;

    setSolving(true);

    // Wait one frame so React can render first
    await new Promise(requestAnimationFrame);
    await new Promise(requestAnimationFrame);

    // Now run heavy computation
    const solution = findSolution(board);

    if (solution) {
      for (const move of solution) {
        setHighlightedTile(move.to.r * SIZE + move.to.c);
        await new Promise((resolve) => setTimeout(resolve, 200));

        setBoard((prev) => {
          const nb = copyBoard(prev);
          [nb[move.from.r][move.from.c], nb[move.to.r][move.to.c]] = [
            nb[move.to.r][move.to.c],
            nb[move.from.r][move.from.c],
          ];
          return nb;
        });

        setHighlightedTile(null);
        await new Promise((resolve) => setTimeout(resolve, 300));
      }

      setSolved(true);
    }

    setSolving(false);
  }, [board, solved, solving]);

  return {
    board,
    solved,
    solving,
    highlightedTile,
    initBoard,
    moveTile,
    autoSolve,
  };
}
