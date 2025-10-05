import React, { createContext, useContext, useState, useCallback } from 'react';
import { api } from '../services/api';
import toast from 'react-hot-toast';

const BoardContext = createContext();

export const useBoard = () => {
  const context = useContext(BoardContext);
  if (!context) {
    throw new Error('useBoard must be used within a BoardProvider');
  }
  return context;
};

export const BoardProvider = ({ children }) => {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all boards
  const fetchBoards = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/boards');
      const boardsData = response.data.data;
      setBoards(boardsData);
      return boardsData;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to fetch boards');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch single board with columns and tasks
  const fetchBoard = useCallback(async (boardId) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(`/boards/${boardId}`);
      return response.data.data;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to fetch board');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create new board
  const createBoard = useCallback(async (boardData) => {
    try {
      const response = await api.post('/boards', boardData);
      const newBoard = response.data.data;
      setBoards(prev => [newBoard, ...prev]);
      toast.success('Board created successfully');
      return newBoard;
    } catch (err) {
      toast.error('Failed to create board');
      throw err;
    }
  }, []);

  // Update board
  const updateBoard = useCallback(async (boardId, boardData) => {
    try {
      const response = await api.put(`/boards/${boardId}`, boardData);
      const updatedBoard = response.data.data;
      setBoards(prev => 
        prev.map(board => board.id === boardId ? updatedBoard : board)
      );
      toast.success('Board updated successfully');
      return updatedBoard;
    } catch (err) {
      toast.error('Failed to update board');
      throw err;
    }
  }, []);

  // Delete board
  const deleteBoard = useCallback(async (boardId) => {
    try {
      await api.delete(`/boards/${boardId}`);
      setBoards(prev => prev.filter(board => board.id !== boardId));
      toast.success('Board deleted successfully');
    } catch (err) {
      toast.error('Failed to delete board');
      throw err;
    }
  }, []);

  // Create column
  const createColumn = useCallback(async (boardId, columnData) => {
    try {
      const response = await api.post('/columns', {
        ...columnData,
        board_id: boardId
      });
      const newColumn = response.data.data;
      toast.success('Column created successfully');
      return newColumn;
    } catch (err) {
      toast.error('Failed to create column');
      throw err;
    }
  }, []);

  // Update column
  const updateColumn = useCallback(async (columnId, columnData) => {
    try {
      const response = await api.put(`/columns/${columnId}`, columnData);
      const updatedColumn = response.data.data;
      toast.success('Column updated successfully');
      return updatedColumn;
    } catch (err) {
      toast.error('Failed to update column');
      throw err;
    }
  }, []);

  // Delete column
  const deleteColumn = useCallback(async (columnId) => {
    try {
      await api.delete(`/columns/${columnId}`);
      toast.success('Column deleted successfully');
    } catch (err) {
      toast.error('Failed to delete column');
      throw err;
    }
  }, []);

  // Reorder columns
  const reorderColumns = useCallback(async (columns) => {
    try {
      await api.put('/columns/reorder', { columns });
    } catch (err) {
      toast.error('Failed to reorder columns');
      throw err;
    }
  }, []);

  // Create task
  const createTask = useCallback(async (columnId, taskData) => {
    try {
      const response = await api.post('/tasks', {
        ...taskData,
        column_id: columnId
      });
      const newTask = response.data.data;
      toast.success('Task created successfully');
      return newTask;
    } catch (err) {
      toast.error('Failed to create task');
      throw err;
    }
  }, []);

  // Update task
  const updateTask = useCallback(async (taskId, taskData) => {
    try {
      const response = await api.put(`/tasks/${taskId}`, taskData);
      const updatedTask = response.data.data;
      toast.success('Task updated successfully');
      return updatedTask;
    } catch (err) {
      toast.error('Failed to update task');
      throw err;
    }
  }, []);

  // Delete task
  const deleteTask = useCallback(async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      toast.success('Task deleted successfully');
    } catch (err) {
      toast.error('Failed to delete task');
      throw err;
    }
  }, []);

  // Move task
  const moveTask = useCallback(async (taskId, columnId, position) => {
    try {
      const response = await api.put(`/tasks/${taskId}/move`, {
        column_id: columnId,
        position
      });
      return response.data.data;
    } catch (err) {
      toast.error('Failed to move task');
      throw err;
    }
  }, []);

  // Reorder tasks
  const reorderTasks = useCallback(async (tasks) => {
    try {
      await api.put('/tasks/reorder', { tasks });
    } catch (err) {
      toast.error('Failed to reorder tasks');
      throw err;
    }
  }, []);

  const value = {
    boards,
    loading,
    error,
    fetchBoards,
    fetchBoard,
    createBoard,
    updateBoard,
    deleteBoard,
    createColumn,
    updateColumn,
    deleteColumn,
    reorderColumns,
    createTask,
    updateTask,
    deleteTask,
    moveTask,
    reorderTasks
  };

  return (
    <BoardContext.Provider value={value}>
      {children}
    </BoardContext.Provider>
  );
};
