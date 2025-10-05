import React from 'react';
import './BoardCard.css';

const BoardCard = ({ board, onClick }) => {
  const handleClick = () => {
    onClick(board);
  };

  return (
    <div 
      className="board-card"
      onClick={handleClick}
      style={{ '--board-color': board.color }}
    >
      <div className="board-card-header">
        <div 
          className="board-color-dot"
          style={{ backgroundColor: board.color }}
        />
        <h3 className="board-title">{board.title}</h3>
      </div>
      
      {board.description && (
        <p className="board-description">{board.description}</p>
      )}
      
      <div className="board-stats">
        <div className="board-stat">
          <span className="stat-label">Columns</span>
          <span className="stat-value">{board.columns?.length || 0}</span>
        </div>
        <div className="board-stat">
          <span className="stat-label">Tasks</span>
          <span className="stat-value">
            {board.columns?.reduce((sum, col) => sum + (col.tasks?.length || 0), 0) || 0}
          </span>
        </div>
      </div>
      
      <div className="board-card-footer">
        <span className="board-date">
          Created {new Date(board.created_at).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default BoardCard;