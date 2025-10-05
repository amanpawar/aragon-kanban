import React, { useState, useEffect } from 'react';
import { X, Calendar, Flag, Tag } from 'lucide-react';
import './Modal.css';

const TaskModal = ({ isOpen, onClose, onSubmit, title, initialData, column }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    due_date: '',
    labels: []
  });
  const [errors, setErrors] = useState({});
  const [newLabel, setNewLabel] = useState({ name: '', color: '#e2e8f0' });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        priority: initialData.priority || 'medium',
        due_date: initialData.due_date || '',
        labels: initialData.labels || []
      });
    } else {
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        due_date: '',
        labels: []
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 200) {
      newErrors.title = 'Title must be less than 200 characters';
    }

    if (formData.description && formData.description.length > 1000) {
      newErrors.description = 'Description must be less than 1000 characters';
    }

    if (formData.due_date && !formData.due_date.match(/^\d{4}-\d{2}-\d{2}$/)) {
      newErrors.due_date = 'Please enter a valid date (YYYY-MM-DD)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleAddLabel = () => {
    if (newLabel.name.trim()) {
      setFormData(prev => ({
        ...prev,
        labels: [...prev.labels, { ...newLabel, name: newLabel.name.trim() }]
      }));
      setNewLabel({ name: '', color: '#e2e8f0' });
    }
  };

  const handleRemoveLabel = (index) => {
    setFormData(prev => ({
      ...prev,
      labels: prev.labels.filter((_, i) => i !== index)
    }));
  };

  const handleNewLabelChange = (e) => {
    const { name, value } = e.target;
    setNewLabel(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content task-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {column && (
            <div className="form-info">
              <span className="form-info-text">Adding to: {column.title}</span>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Task Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={`form-input ${errors.title ? 'error' : ''}`}
              placeholder="Enter task title"
              maxLength={200}
            />
            {errors.title && (
              <span className="form-error">{errors.title}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className={`form-textarea ${errors.description ? 'error' : ''}`}
              placeholder="Enter task description (optional)"
              rows={4}
              maxLength={1000}
            />
            {errors.description && (
              <span className="form-error">{errors.description}</span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="priority" className="form-label">
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="form-select"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="due_date" className="form-label">
                Due Date
              </label>
              <input
                type="date"
                id="due_date"
                name="due_date"
                value={formData.due_date}
                onChange={handleChange}
                className={`form-input ${errors.due_date ? 'error' : ''}`}
              />
              {errors.due_date && (
                <span className="form-error">{errors.due_date}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Labels</label>
            <div className="labels-container">
              {formData.labels.map((label, index) => (
                <div key={index} className="label-item">
                  <span
                    className="label-preview"
                    style={{ backgroundColor: label.color }}
                  >
                    {label.name}
                  </span>
                  <button
                    type="button"
                    className="label-remove"
                    onClick={() => handleRemoveLabel(index)}
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
              
              <div className="add-label-form">
                <input
                  type="text"
                  name="name"
                  value={newLabel.name}
                  onChange={handleNewLabelChange}
                  className="form-input label-input"
                  placeholder="Label name"
                  maxLength={20}
                />
                <input
                  type="color"
                  name="color"
                  value={newLabel.color}
                  onChange={handleNewLabelChange}
                  className="color-picker-small"
                />
                <button
                  type="button"
                  className="btn-add-label"
                  onClick={handleAddLabel}
                  disabled={!newLabel.name.trim()}
                >
                  Add
                </button>
              </div>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {initialData ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
