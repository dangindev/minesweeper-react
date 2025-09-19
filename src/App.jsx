import React from 'react'
import GameHeader from './components/GameHeader'
import Board from './components/Board'
import useGameState from './hooks/useGameState'
import './App.css'

function App() {
  const {
    board,
    gameStatus,
    timer,
    remainingMines,
    handleCellClick,
    handleCellRightClick,
    restartGame
  } = useGameState(9, 9, 10); // 9x9 board with 10 mines

  return (
    <div className="app">
      <h1>Minesweeper</h1>
      <GameHeader
        mineCount={remainingMines}
        gameStatus={gameStatus}
        onRestart={restartGame}
        timer={timer}
      />
      <Board
        board={board}
        onCellClick={handleCellClick}
        onCellRightClick={handleCellRightClick}
        gameStatus={gameStatus}
      />
      <div className="instructions">
        <p>Left click to reveal cells • Right click to flag/unflag mines</p>
      </div>
    </div>
  )
}

export default App
