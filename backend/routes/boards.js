const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { validateBoard } = require('../middleware/validation');
const logger = require('../utils/logger');

// Get all boards
router.get('/', async (req, res) => {
  try {
    const boards = await db('boards')
      .select('*')
      .orderBy('created_at', 'desc');
    
    logger.info('Retrieved all boards');
    res.json({
      success: true,
      data: boards
    });
  } catch (error) {
    logger.error('Error retrieving boards:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve boards'
    });
  }
});

// Get board by ID with columns and tasks
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const board = await db('boards').where('id', id).first();
    if (!board) {
      return res.status(404).json({
        success: false,
        message: 'Board not found'
      });
    }

    const columns = await db('columns')
      .where('board_id', id)
      .orderBy('position', 'asc');

    const tasks = await db('tasks')
      .whereIn('column_id', columns.map(col => col.id))
      .orderBy('position', 'asc');

    // Attach tasks to their respective columns and parse labels
    columns.forEach(column => {
      column.tasks = tasks.filter(task => task.column_id === column.id).map(task => {
        // Parse labels if they exist and are strings
        if (task.labels && typeof task.labels === 'string') {
          try {
            task.labels = JSON.parse(task.labels);
          } catch (error) {
            logger.warn('Failed to parse task labels JSON:', error);
            task.labels = [];
          }
        }
        return task;
      });
    });

    board.columns = columns;

    logger.info(`Retrieved board ${id} with columns and tasks`);
    res.json({
      success: true,
      data: board
    });
  } catch (error) {
    logger.error('Error retrieving board:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve board'
    });
  }
});

// Create new board
router.post('/', validateBoard, async (req, res) => {
  try {
    const { title, description, color } = req.body;
    
    const [board] = await db('boards')
      .insert({
        title,
        description,
        color: color || '#3B82F6'
      })
      .returning('*');

    // Create default columns
    const defaultColumns = [
      { title: 'To Do', position: 0, color: '#6B7280' },
      { title: 'In Progress', position: 1, color: '#F59E0B' },
      { title: 'Done', position: 2, color: '#10B981' }
    ];

    const columns = await db('columns')
      .insert(
        defaultColumns.map(col => ({
          ...col,
          board_id: board.id
        }))
      )
      .returning('*');

    // Initialize columns with empty tasks array
    board.columns = columns.map(col => ({ ...col, tasks: [] }));

    logger.info(`Created new board: ${board.title}`);
    res.status(201).json({
      success: true,
      data: board
    });
  } catch (error) {
    logger.error('Error creating board:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create board'
    });
  }
});

// Update board
router.put('/:id', validateBoard, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, color } = req.body;
    
    const [updatedBoard] = await db('boards')
      .where('id', id)
      .update({
        title,
        description,
        color,
        updated_at: db.fn.now()
      })
      .returning('*');

    if (!updatedBoard) {
      return res.status(404).json({
        success: false,
        message: 'Board not found'
      });
    }

    logger.info(`Updated board ${id}: ${updatedBoard.title}`);
    res.json({
      success: true,
      data: updatedBoard
    });
  } catch (error) {
    logger.error('Error updating board:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update board'
    });
  }
});

// Delete board
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const deleted = await db('boards').where('id', id).del();
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Board not found'
      });
    }

    logger.info(`Deleted board ${id}`);
    res.json({
      success: true,
      message: 'Board deleted successfully'
    });
  } catch (error) {
    logger.error('Error deleting board:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete board'
    });
  }
});

module.exports = router;
