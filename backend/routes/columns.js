const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { validateColumn } = require('../middleware/validation');
const logger = require('../utils/logger');

// Get all columns for a board
router.get('/board/:boardId', async (req, res) => {
  try {
    const { boardId } = req.params;
    
    const columns = await db('columns')
      .where('board_id', boardId)
      .orderBy('position', 'asc');

    logger.info(`Retrieved columns for board ${boardId}`);
    res.json({
      success: true,
      data: columns
    });
  } catch (error) {
    logger.error('Error retrieving columns:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve columns'
    });
  }
});

// Create new column
router.post('/', validateColumn, async (req, res) => {
  try {
    const { title, board_id, position, color } = req.body;
    
    // If no position provided, add to end
    let finalPosition = position;
    if (position === undefined) {
      const lastColumn = await db('columns')
        .where('board_id', board_id)
        .orderBy('position', 'desc')
        .first();
      finalPosition = lastColumn ? lastColumn.position + 1 : 0;
    }
    
    const [column] = await db('columns')
      .insert({
        title,
        board_id,
        position: finalPosition,
        color: color || '#6B7280'
      })
      .returning('*');

    logger.info(`Created new column: ${column.title}`);
    res.status(201).json({
      success: true,
      data: column
    });
  } catch (error) {
    logger.error('Error creating column:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create column'
    });
  }
});

// Update column
router.put('/:id', validateColumn, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, position, color } = req.body;
    
    const [updatedColumn] = await db('columns')
      .where('id', id)
      .update({
        title,
        position,
        color,
        updated_at: db.fn.now()
      })
      .returning('*');

    if (!updatedColumn) {
      return res.status(404).json({
        success: false,
        message: 'Column not found'
      });
    }

    logger.info(`Updated column ${id}: ${updatedColumn.title}`);
    res.json({
      success: true,
      data: updatedColumn
    });
  } catch (error) {
    logger.error('Error updating column:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update column'
    });
  }
});

// Delete column
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const deleted = await db('columns').where('id', id).del();
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Column not found'
      });
    }

    logger.info(`Deleted column ${id}`);
    res.json({
      success: true,
      message: 'Column deleted successfully'
    });
  } catch (error) {
    logger.error('Error deleting column:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete column'
    });
  }
});

// Reorder columns
router.put('/reorder', async (req, res) => {
  try {
    const { columns } = req.body;
    
    if (!Array.isArray(columns)) {
      return res.status(400).json({
        success: false,
        message: 'Columns must be an array'
      });
    }

    const updatePromises = columns.map((col, index) => 
      db('columns')
        .where('id', col.id)
        .update({ position: index })
    );

    await Promise.all(updatePromises);

    logger.info('Reordered columns');
    res.json({
      success: true,
      message: 'Columns reordered successfully'
    });
  } catch (error) {
    logger.error('Error reordering columns:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to reorder columns'
    });
  }
});

module.exports = router;
