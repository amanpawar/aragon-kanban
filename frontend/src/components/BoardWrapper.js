import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useBoard } from '../context/BoardContext';
import KanbanBoard from './KanbanBoard';

const BoardWrapper = () => {
  const { id } = useParams();
  const { fetchBoard } = useBoard();
  const [board, setBoard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('BoardWrapper: useEffect triggered with id:', id);
    if (id) {
      loadBoard();
    }
  }, [id]);

  const loadBoard = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log('BoardWrapper: Fetching board with ID:', id);
      const boardData = await fetchBoard(id);
      console.log('BoardWrapper loaded board:', boardData);
      setBoard(boardData);
    } catch (err) {
      console.error('Failed to load board:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBoardUpdate = (updatedBoard) => {
    setBoard(updatedBoard);
  };

  if (loading) {
    return (
      <div className="board-loading">
        <div className="loading-spinner"></div>
        <p>Loading board...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="board-error">
        <div className="error-icon">⚠️</div>
        <h3>Failed to load board</h3>
        <p>{error}</p>
        <button onClick={loadBoard}>Try Again</button>
      </div>
    );
  }

  if (!board) {
    return (
      <div className="board-error">
        <div className="error-icon">⚠️</div>
        <h3>Board not found</h3>
        <p>The board you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <KanbanBoard 
      board={board} 
      onBoardUpdate={handleBoardUpdate}
    />
  );
};

export default BoardWrapper;
