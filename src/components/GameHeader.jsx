import React from 'react';
import './GameHeader.css';

const GameHeader = ({ mineCount, gameStatus, onRestart, timer }) => {
  const getStatusEmoji = () => {
    switch (gameStatus) {
      case 'won':
        return '😎';
      case 'lost':
        return '😵';
      default:
        return '🙂';
    }
  };

  return (
    <div className="game-header">
      <div className="mine-counter">
        💣 {mineCount}
      </div>
      <button className="restart-button" onClick={onRestart}>
        {getStatusEmoji()}
      </button>
      <div className="timer">
        ⏰ {timer}
      </div>
    </div>
  );
};

export default GameHeader;