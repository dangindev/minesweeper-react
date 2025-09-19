// Minesweeper game utility functions

export const CELL_STATES = {
  HIDDEN: 'hidden',
  REVEALED: 'revealed',
  FLAGGED: 'flagged'
};

export const GAME_STATUS = {
  PLAYING: 'playing',
  WON: 'won',
  LOST: 'lost'
};

// Create empty board with mines randomly placed
export const createBoard = (rows, cols, mineCount) => {
  const board = Array(rows).fill(null).map(() =>
    Array(cols).fill(null).map(() => ({
      isMine: false,
      neighborCount: 0,
      state: CELL_STATES.HIDDEN
    }))
  );

  // Place mines randomly
  let minesPlaced = 0;
  while (minesPlaced < mineCount) {
    const row = Math.floor(Math.random() * rows);
    const col = Math.floor(Math.random() * cols);
    
    if (!board[row][col].isMine) {
      board[row][col].isMine = true;
      minesPlaced++;
    }
  }

  // Calculate neighbor counts
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (!board[row][col].isMine) {
        board[row][col].neighborCount = countNeighborMines(board, row, col);
      }
    }
  }

  return board;
};

// Count mines in neighboring cells
const countNeighborMines = (board, row, col) => {
  let count = 0;
  const rows = board.length;
  const cols = board[0].length;

  for (let r = Math.max(0, row - 1); r <= Math.min(rows - 1, row + 1); r++) {
    for (let c = Math.max(0, col - 1); c <= Math.min(cols - 1, col + 1); c++) {
      if (r !== row || c !== col) {
        if (board[r][c].isMine) count++;
      }
    }
  }

  return count;
};

// Reveal cell and adjacent empty cells (flood fill)
export const revealCell = (board, row, col) => {
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));
  const rows = newBoard.length;
  const cols = newBoard[0].length;

  const reveal = (r, c) => {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    if (newBoard[r][c].state !== CELL_STATES.HIDDEN) return;

    newBoard[r][c].state = CELL_STATES.REVEALED;

    // If cell has no neighboring mines, reveal all neighbors
    if (newBoard[r][c].neighborCount === 0 && !newBoard[r][c].isMine) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          reveal(r + dr, c + dc);
        }
      }
    }
  };

  reveal(row, col);
  return newBoard;
};

// Toggle flag on cell
export const toggleFlag = (board, row, col) => {
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));
  const cell = newBoard[row][col];

  if (cell.state === CELL_STATES.HIDDEN) {
    cell.state = CELL_STATES.FLAGGED;
  } else if (cell.state === CELL_STATES.FLAGGED) {
    cell.state = CELL_STATES.HIDDEN;
  }

  return newBoard;
};

// Check if game is won
export const isGameWon = (board) => {
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[0].length; col++) {
      const cell = board[row][col];
      if (!cell.isMine && cell.state !== CELL_STATES.REVEALED) {
        return false;
      }
    }
  }
  return true;
};

// Get remaining mine count (total mines - flags placed)
export const getRemainingMines = (board, totalMines) => {
  let flagCount = 0;
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[0].length; col++) {
      if (board[row][col].state === CELL_STATES.FLAGGED) {
        flagCount++;
      }
    }
  }
  return totalMines - flagCount;
};