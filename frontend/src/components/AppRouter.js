import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './Layout';
import BoardList from './BoardList';
import BoardWrapper from './BoardWrapper';
import BoardModal from './BoardModal';
import { useBoard } from '../context/BoardContext';

const AppRouter = () => {
  const { fetchBoards, createBoard } = useBoard();
  const [boards, setBoards] = useState([]);
  const [currentBoard, setCurrentBoard] = useState(null);
  const [showBoardModal, setShowBoardModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    loadBoards();
  }, []);

  // Update current board based on URL
  useEffect(() => {
    const pathParts = location.pathname.split('/');
    if (pathParts[1] === 'board' && pathParts[2]) {
      const boardId = parseInt(pathParts[2]);
      const board = boards.find(b => b.id === boardId);
      if (board && board.id !== currentBoard?.id) {
        console.log('AppRouter: Setting current board from URL:', board);
        setCurrentBoard(board);
      }
    } else {
      setCurrentBoard(null);
    }
  }, [location.pathname, boards, currentBoard]);

  const loadBoards = async () => {
    try {
      const data = await fetchBoards();
      console.log('AppRouter loaded boards:', data);
      setBoards(data || []);
    } catch (error) {
      console.error('Failed to load boards:', error);
      setBoards([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBoardSelect = (board) => {
    console.log('AppRouter: Board selected:', board);
    setCurrentBoard(board);
  };

  const handleCreateBoard = () => {
    setShowBoardModal(true);
  };

  const handleBoardCreated = async (newBoard) => {
    try {
      const createdBoard = await createBoard(newBoard);
      setBoards(prev => {
        const currentBoards = Array.isArray(prev) ? prev : [];
        return [...currentBoards, createdBoard];
      });
      setCurrentBoard(createdBoard);
      setShowBoardModal(false);
    } catch (error) {
      console.error('Failed to create board:', error);
    }
  };

  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner"></div>
        <p>Loading application...</p>
      </div>
    );
  }

  return (
    <>
      <Layout 
        boards={boards || []}
        currentBoard={currentBoard}
        onBoardSelect={handleBoardSelect}
        onCreateBoard={handleCreateBoard}
      >
        <Routes>
          <Route path="/" element={<BoardList boards={boards || []} onBoardSelect={handleBoardSelect} onCreateBoard={handleCreateBoard} />} />
          <Route path="/board/:id" element={<BoardWrapper />} />
        </Routes>
      </Layout>
      
      {showBoardModal && (
        <BoardModal
          isOpen={showBoardModal}
          onClose={() => setShowBoardModal(false)}
          onSubmit={handleBoardCreated}
          title="Create New Board"
        />
      )}
    </>
  );
};

export default AppRouter;
