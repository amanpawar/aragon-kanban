import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBoard } from '../context/BoardContext';
import BoardCard from './BoardCard';
import BoardModal from './BoardModal';
import './BoardList.css';

const BoardList = ({ boards = [], onBoardSelect, onCreateBoard }) => {
  const { fetchBoards, createBoard } = useBoard();
  const [localBoards, setLocalBoards] = useState(boards);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadBoards();
  }, []);

  useEffect(() => {
    setLocalBoards(boards);
  }, [boards]);

  const loadBoards = async () => {
    setLoading(true);
    try {
      const data = await fetchBoards();
      console.log('BoardList loaded boards:', data);
      setLocalBoards(data || []);
    } catch (error) {
      console.error('Failed to load boards:', error);
      setLocalBoards([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBoard = async (boardData) => {
    try {
      const newBoard = await createBoard(boardData);
      setLocalBoards(prev => {
        const currentBoards = Array.isArray(prev) ? prev : [];
        return [...currentBoards, newBoard];
      });
      setShowModal(false);
      if (onCreateBoard) {
        onCreateBoard(newBoard);
      }
      navigate(`/board/${newBoard.id}`);
    } catch (error) {
      console.error('Failed to create board:', error);
    }
  };

  const handleBoardSelect = (board) => {
    if (onBoardSelect) {
      onBoardSelect(board);
    }
    navigate(`/board/${board.id}`);
  };

  if (loading) {
    return (
      <div className="board-list-loading">
        <div className="loading-spinner"></div>
        <p>Loading boards...</p>
      </div>
    );
  }

  return (
    <div className="board-list">
      <div className="board-list-header">
        <h1>All Boards</h1>
      </div>

      <div className="board-list-content">
        {!localBoards || localBoards.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-content">
              <h3>No boards found</h3>
              <p>Create your first board to get started with project management.</p>
            </div>
          </div>
        ) : (
          <div className="boards-grid">
            {localBoards && localBoards.map((board) => (
              <BoardCard
                key={board.id}
                board={board}
                onClick={() => handleBoardSelect(board)}
              />
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <BoardModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onSubmit={handleCreateBoard}
          title="Create New Board"
        />
      )}
    </div>
  );
};

export default BoardList;