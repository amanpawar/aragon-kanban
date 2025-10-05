import React, { useState, useEffect } from 'react';
import { Plus, MoreVertical } from 'lucide-react';
import { useBoard } from '../context/BoardContext';
import Column from './Column';
import TaskModal from './TaskModal';
import ColumnModal from './ColumnModal';
import './KanbanBoard.css';

const KanbanBoard = ({ board, onBoardUpdate }) => {
  const { 
    fetchBoard, 
    createColumn, 
    updateColumn, 
    deleteColumn, 
    createTask,
    updateTask,
    deleteTask
  } = useBoard();
  
  const [boardData, setBoardData] = useState(board);
  const [loading, setLoading] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showColumnModal, setShowColumnModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [editingColumn, setEditingColumn] = useState(null);
  const [selectedColumn, setSelectedColumn] = useState(null);

  useEffect(() => {
    if (board?.id) {
      loadBoardData();
    }
  }, [board?.id]);

  const loadBoardData = async () => {
    setLoading(true);
    try {
      const data = await fetchBoard(board.id);
      setBoardData(data);
      onBoardUpdate(data);
    } catch (error) {
      console.error('Failed to load board:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const newTask = await createTask(selectedColumn.id, taskData);
      
      setBoardData(prev => ({
        ...prev,
        columns: prev.columns.map(col => 
          col.id === selectedColumn.id 
            ? { ...col, tasks: [...(col.tasks || []), newTask] }
            : col
        )
      }));
      
      setShowTaskModal(false);
      setSelectedColumn(null);
    } catch (error) {
      console.error('Failed to create task:', error);
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      const updatedTask = await updateTask(editingTask.id, taskData);
      
      setBoardData(prev => ({
        ...prev,
        columns: prev.columns.map(col => ({
          ...col,
          tasks: col.tasks.map(task => 
            task.id === editingTask.id ? updatedTask : task
          )
        }))
      }));
      
      setShowTaskModal(false);
      setEditingTask(null);
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await deleteTask(taskId);
      
      setBoardData(prev => ({
        ...prev,
        columns: prev.columns.map(col => ({
          ...col,
          tasks: col.tasks.filter(task => task.id !== taskId)
        }))
      }));
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const handleCreateColumn = async (columnData) => {
    try {
      const newColumn = await createColumn(boardData.id, columnData);
      
      setBoardData(prev => ({
        ...prev,
        columns: [...prev.columns, { ...newColumn, tasks: [] }]
      }));
      
      setShowColumnModal(false);
    } catch (error) {
      console.error('Failed to create column:', error);
    }
  };

  const handleUpdateColumn = async (columnData) => {
    try {
      const updatedColumn = await updateColumn(editingColumn.id, columnData);
      
      setBoardData(prev => ({
        ...prev,
        columns: prev.columns.map(col => 
          col.id === editingColumn.id ? { ...col, ...updatedColumn } : col
        )
      }));
      
      setShowColumnModal(false);
      setEditingColumn(null);
    } catch (error) {
      console.error('Failed to update column:', error);
    }
  };

  const handleDeleteColumn = async (columnId) => {
    if (window.confirm('Are you sure you want to delete this column? All tasks in this column will be deleted.')) {
      try {
        await deleteColumn(columnId);
        
        setBoardData(prev => ({
          ...prev,
          columns: prev.columns.filter(col => col.id !== columnId)
        }));
      } catch (error) {
        console.error('Failed to delete column:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Loading board...</p>
      </div>
    );
  }

  if (!boardData) {
    return (
      <div className="error">
        <div className="error-icon">⚠️</div>
        <h3>Board not found</h3>
        <p>The board you're looking for doesn't exist or has been deleted.</p>
      </div>
    );
  }

  if (!boardData.columns || boardData.columns.length === 0) {
    return (
      <div className="empty-board">
        <div className="empty-board-content">
          <h3>This board is empty. Create a new column to get started.</h3>
          <button
            className="add-column-button"
            onClick={() => setShowColumnModal(true)}
          >
            <Plus size={20} />
            <span>Add New Column</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="kanban-board">
      <div className="kanban-columns">
        {boardData.columns?.map((column, index) => {
          if (!column || !column.id) {
            return null;
          }
          return (
            <Column
              key={column.id}
              column={{ ...column, tasks: column.tasks || [] }}
              index={index}
              onAddTask={(col) => {
                setSelectedColumn(col);
                setShowTaskModal(true);
              }}
              onEditTask={(task) => {
                setEditingTask(task);
                setShowTaskModal(true);
              }}
              onDeleteTask={handleDeleteTask}
              onEditColumn={(col) => {
                setEditingColumn(col);
                setShowColumnModal(true);
              }}
              onDeleteColumn={handleDeleteColumn}
            />
          );
        })}
        
        <button
          className="add-column-button"
          onClick={() => setShowColumnModal(true)}
        >
          <Plus size={20} />
          <span>New Column</span>
        </button>
      </div>

      {showTaskModal && (
        <TaskModal
          isOpen={showTaskModal}
          onClose={() => {
            setShowTaskModal(false);
            setEditingTask(null);
            setSelectedColumn(null);
          }}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          title={editingTask ? 'Edit Task' : 'Create Task'}
          initialData={editingTask}
          column={selectedColumn}
        />
      )}

      {showColumnModal && (
        <ColumnModal
          isOpen={showColumnModal}
          onClose={() => {
            setShowColumnModal(false);
            setEditingColumn(null);
          }}
          onSubmit={editingColumn ? handleUpdateColumn : handleCreateColumn}
          title={editingColumn ? 'Edit Column' : 'Create Column'}
          initialData={editingColumn}
        />
      )}
    </div>
  );
};

export default KanbanBoard;