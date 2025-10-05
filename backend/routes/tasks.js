const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { validateTask } = require('../middleware/validation');
const logger = require('../utils/logger');

// Get all tasks for a column
router.get('/column/:columnId', async (req, res) => {
  try {
    const { columnId } = req.params;
    
    const tasks = await db('tasks')
      .where('column_id', columnId)
      .orderBy('position', 'asc');

    logger.info(`Retrieved tasks for column ${columnId}`);
    res.json({
      success: true,
      data: tasks
    });
  } catch (error) {
    logger.error('Error retrieving tasks:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve tasks'
    });
  }
});

// Create new task
router.post('/', validateTask, async (req, res) => {
  try {
    const { title, description, column_id, position, priority, due_date, labels } = req.body;
    
    // If no position provided, add to end
    let finalPosition = position;
    if (position === undefined) {
      const lastTask = await db('tasks')
        .where('column_id', column_id)
        .orderBy('position', 'desc')
        .first();
      finalPosition = lastTask ? lastTask.position + 1 : 0;
    }
    
    const [task] = await db('tasks')
      .insert({
        title,
        description,
        column_id,
        position: finalPosition,
        priority: priority || 'medium',
        due_date,
        labels: labels ? JSON.stringify(labels) : null
      })
      .returning('*');

    // Parse labels back to object if it's a string
    if (task.labels && typeof task.labels === 'string') {
      try {
        task.labels = JSON.parse(task.labels);
      } catch (error) {
        logger.warn('Failed to parse labels JSON:', error);
        task.labels = [];
      }
    }

    logger.info(`Created new task: ${task.title}`);
    res.status(201).json({
      success: true,
      data: task
    });
  } catch (error) {
    logger.error('Error creating task:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create task'
    });
  }
});

// Update task
router.put('/:id', validateTask, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, column_id, position, priority, due_date, labels } = req.body;
    
    const updateData = {
      title,
      description,
      priority,
      due_date,
      updated_at: db.fn.now()
    };

    if (column_id !== undefined) updateData.column_id = column_id;
    if (position !== undefined) updateData.position = position;
    if (labels !== undefined) updateData.labels = JSON.stringify(labels);
    
    const [updatedTask] = await db('tasks')
      .where('id', id)
      .update(updateData)
      .returning('*');

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // Parse labels back to object if it's a string
    if (updatedTask.labels && typeof updatedTask.labels === 'string') {
      try {
        updatedTask.labels = JSON.parse(updatedTask.labels);
      } catch (error) {
        logger.warn('Failed to parse labels JSON:', error);
        updatedTask.labels = [];
      }
    }

    logger.info(`Updated task ${id}: ${updatedTask.title}`);
    res.json({
      success: true,
      data: updatedTask
    });
  } catch (error) {
    logger.error('Error updating task:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update task'
    });
  }
});

// Delete task
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const deleted = await db('tasks').where('id', id).del();
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    logger.info(`Deleted task ${id}`);
    res.json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    logger.error('Error deleting task:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete task'
    });
  }
});

// Move task between columns
router.put('/:id/move', async (req, res) => {
  try {
    const { id } = req.params;
    const { column_id, position } = req.body;
    
    if (column_id === undefined || position === undefined) {
      return res.status(400).json({
        success: false,
        message: 'column_id and position are required'
      });
    }

    const [movedTask] = await db('tasks')
      .where('id', id)
      .update({
        column_id,
        position,
        updated_at: db.fn.now()
      })
      .returning('*');

    if (!movedTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    logger.info(`Moved task ${id} to column ${column_id} at position ${position}`);
    res.json({
      success: true,
      data: movedTask
    });
  } catch (error) {
    logger.error('Error moving task:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to move task'
    });
  }
});

// Reorder tasks within a column
router.put('/reorder', async (req, res) => {
  try {
    const { tasks } = req.body;
    
    if (!Array.isArray(tasks)) {
      return res.status(400).json({
        success: false,
        message: 'Tasks must be an array'
      });
    }

    const updatePromises = tasks.map((task, index) => 
      db('tasks')
        .where('id', task.id)
        .update({ position: index })
    );

    await Promise.all(updatePromises);

    logger.info('Reordered tasks');
    res.json({
      success: true,
      message: 'Tasks reordered successfully'
    });
  } catch (error) {
    logger.error('Error reordering tasks:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to reorder tasks'
    });
  }
});

module.exports = router;
