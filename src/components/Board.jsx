import React from 'react';
import Cell from './Cell';
import './Board.css';

const Board = ({ board, onCellClick, onCellRightClick, gameStatus }) => {
  return (
    <div className="board">
      {board.map((row, rowIndex) => (
        <div key={rowIndex} className="board-row">
          {row.map((cell, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              cell={cell}
              row={rowIndex}
              col={colIndex}
              onCellClick={onCellClick}
              onCellRightClick={onCellRightClick}
              gameStatus={gameStatus}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default Board;