import React from 'react';
import { CELL_STATES } from '../utils/gameUtils';
import './Cell.css';

const Cell = ({ cell, row, col, onCellClick, onCellRightClick, gameStatus }) => {
  const handleClick = () => {
    if (gameStatus !== 'playing') return;
    if (cell.state === CELL_STATES.FLAGGED) return;
    onCellClick(row, col);
  };

  const handleRightClick = (e) => {
    e.preventDefault();
    if (gameStatus !== 'playing') return;
    if (cell.state === CELL_STATES.REVEALED) return;
    onCellRightClick(row, col);
  };

  const getCellContent = () => {
    if (cell.state === CELL_STATES.FLAGGED) {
      return '🚩';
    }
    
    if (cell.state === CELL_STATES.REVEALED) {
      if (cell.isMine) {
        return '💣';
      }
      return cell.neighborCount > 0 ? cell.neighborCount : '';
    }
    
    return '';
  };

  const getCellClass = () => {
    let className = 'cell';
    
    if (cell.state === CELL_STATES.REVEALED) {
      className += ' revealed';
      if (cell.isMine) {
        className += ' mine';
      } else if (cell.neighborCount > 0) {
        className += ` number-${cell.neighborCount}`;
      }
    } else if (cell.state === CELL_STATES.FLAGGED) {
      className += ' flagged';
    } else {
      className += ' hidden';
    }
    
    return className;
  };

  return (
    <button
      className={getCellClass()}
      onClick={handleClick}
      onContextMenu={handleRightClick}
      disabled={gameStatus !== 'playing'}
    >
      {getCellContent()}
    </button>
  );
};

export default Cell;