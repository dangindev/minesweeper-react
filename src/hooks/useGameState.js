import { useState, useEffect, useCallback } from 'react';
import {
  createBoard,
  revealCell,
  toggleFlag,
  isGameWon,
  getRemainingMines,
  GAME_STATUS,
  CELL_STATES
} from '../utils/gameUtils';

const useGameState = (rows = 9, cols = 9, mineCount = 10) => {
  const [board, setBoard] = useState(() => createBoard(rows, cols, mineCount));
  const [gameStatus, setGameStatus] = useState(GAME_STATUS.PLAYING);
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Timer effect
  useEffect(() => {
    let interval;
    if (isTimerRunning && gameStatus === GAME_STATUS.PLAYING) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, gameStatus]);

  // Start timer on first click
  const startTimer = useCallback(() => {
    if (!isTimerRunning) {
      setIsTimerRunning(true);
    }
  }, [isTimerRunning]);

  // Handle cell click (reveal)
  const handleCellClick = useCallback((row, col) => {
    if (gameStatus !== GAME_STATUS.PLAYING) return;
    if (board[row][col].state !== CELL_STATES.HIDDEN) return;

    startTimer();

    const newBoard = revealCell(board, row, col);
    setBoard(newBoard);

    // Check if clicked on mine
    if (newBoard[row][col].isMine) {
      setGameStatus(GAME_STATUS.LOST);
      setIsTimerRunning(false);
      // Reveal all mines
      const revealedBoard = newBoard.map(boardRow =>
        boardRow.map(cell => ({
          ...cell,
          state: cell.isMine ? CELL_STATES.REVEALED : cell.state
        }))
      );
      setBoard(revealedBoard);
    } else if (isGameWon(newBoard)) {
      setGameStatus(GAME_STATUS.WON);
      setIsTimerRunning(false);
    }
  }, [board, gameStatus, startTimer]);

  // Handle right click (flag/unflag)
  const handleCellRightClick = useCallback((row, col) => {
    if (gameStatus !== GAME_STATUS.PLAYING) return;

    startTimer();

    const newBoard = toggleFlag(board, row, col);
    setBoard(newBoard);

    // Check win condition after flagging
    if (isGameWon(newBoard)) {
      setGameStatus(GAME_STATUS.WON);
      setIsTimerRunning(false);
    }
  }, [board, gameStatus, startTimer]);

  // Restart game
  const restartGame = useCallback(() => {
    setBoard(createBoard(rows, cols, mineCount));
    setGameStatus(GAME_STATUS.PLAYING);
    setTimer(0);
    setIsTimerRunning(false);
  }, [rows, cols, mineCount]);

  // Get remaining mine count
  const remainingMines = getRemainingMines(board, mineCount);

  return {
    board,
    gameStatus,
    timer,
    remainingMines,
    handleCellClick,
    handleCellRightClick,
    restartGame
  };
};

export default useGameState;