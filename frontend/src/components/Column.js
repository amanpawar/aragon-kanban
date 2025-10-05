import React, { useState } from 'react';
import { Plus, MoreVertical, Edit, Trash2 } from 'lucide-react';
import Task from './Task';
import './Column.css';

const Column = ({ 
  column, 
  index, 
  onAddTask, 
  onEditTask, 
  onDeleteTask, 
  onEditColumn, 
  onDeleteColumn 
}) => {
  const [showMenu, setShowMenu] = useState(false);
  
  const handleAddTask = () => {
    onAddTask(column);
  };

  const handleEditColumn = (e) => {
    e.stopPropagation();
    onEditColumn(column);
  };

  const handleDeleteColumn = (e) => {
    e.stopPropagation();
    onDeleteColumn(column.id);
  };

  const handleMenuToggle = (e) => {
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  const handleMenuClose = () => {
    setShowMenu(false);
  };

  if (!column || !column.id) {
    return null;
  }

  const getColumnColor = (index) => {
    const colors = ['#49C4E5', '#635FC7', '#67E2AE'];
    return colors[index % colors.length];
  };

  const columnColor = getColumnColor(index);

  return (
    <div 
      className="column" 
      style={{ '--column-color': columnColor }}
    >
      <div className="column-header">
        <div className="column-title">
          <div 
            className="column-color-dot" 
            style={{ backgroundColor: columnColor }}
          ></div>
          <h3>{column.title}</h3>
          <span className="task-count">({(column.tasks || []).length})</span>
        </div>
        <div className="column-actions">
          <button
            className="column-menu-button"
            onClick={handleMenuToggle}
          >
            <MoreVertical size={16} />
          </button>
          {showMenu && (
            <div className="column-menu">
              <button onClick={handleEditColumn}>
                <Edit size={14} />
                Edit Column
              </button>
              <button onClick={handleDeleteColumn} className="delete-button">
                <Trash2 size={14} />
                Delete Column
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="column-content">
        {(column.tasks || []).map((task, taskIndex) => {
          if (!task || !task.id) {
            return null;
          }
          return (
            <Task
              key={task.id}
              task={task}
              index={taskIndex}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
            />
          );
        })}
        
        <button
          className="add-task-button"
          onClick={handleAddTask}
        >
          <Plus size={16} />
          <span>Add New Task</span>
        </button>
      </div>
    </div>
  );
};

export default Column;