import React, { useState } from 'react';
import { MoreVertical, Edit, Trash2 } from 'lucide-react';
import './Task.css';

const Task = ({ task, index, onEdit, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);

  const handleMenuToggle = (e) => {
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit(task);
    setShowMenu(false);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
    setShowMenu(false);
  };

  const handleMenuClose = () => {
    setShowMenu(false);
  };

  if (!task || !task.id) {
    return null;
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#EA5555';
      case 'medium':
        return '#F7B731';
      case 'low':
        return '#67E2AE';
      default:
        return '#828FA3';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { text: 'Overdue', color: '#EA5555' };
    } else if (diffDays === 0) {
      return { text: 'Today', color: '#F7B731' };
    } else if (diffDays === 1) {
      return { text: 'Tomorrow', color: '#F7B731' };
    } else if (diffDays <= 7) {
      return { text: `${diffDays} days`, color: '#67E2AE' };
    } else {
      return { text: date.toLocaleDateString(), color: '#828FA3' };
    }
  };

  const dueDate = formatDate(task.due_date);
  const labels = Array.isArray(task.labels) ? task.labels : [];
  
  // Debug labels
  if (labels.length > 0) {
    console.log('Task labels:', labels);
  }

  return (
    <div 
      className="task"
      onClick={handleMenuClose}
    >
      <div className="task-header">
        <div className="task-menu">
          <button
            className="task-menu-button"
            onClick={handleMenuToggle}
          >
            <MoreVertical size={16} />
          </button>
          {showMenu && (
            <div className="task-menu-dropdown">
              <button onClick={handleEdit}>
                <Edit size={14} />
                Edit Task
              </button>
              <button onClick={handleDelete} className="delete-button">
                <Trash2 size={14} />
                Delete Task
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="task-content">
        <h4 className="task-title">{task.title}</h4>
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
      </div>

      {labels.length > 0 && (
        <div className="task-labels">
          {labels.map((label, index) => {
            // Handle both object and string labels
            const labelName = typeof label === 'object' ? label.name : label;
            const labelColor = typeof label === 'object' ? label.color : '#6B7280';
            
            return (
              <span 
                key={index} 
                className="task-label"
                style={{ backgroundColor: labelColor }}
              >
                {labelName}
              </span>
            );
          })}
        </div>
      )}

      <div className="task-footer">
        {dueDate && (
          <div className="task-due-date" style={{ color: dueDate.color }}>
            <span>{dueDate.text}</span>
          </div>
        )}
        <div 
          className="task-priority-indicator"
          style={{ backgroundColor: getPriorityColor(task.priority) }}
        />
      </div>
    </div>
  );
};

export default Task;