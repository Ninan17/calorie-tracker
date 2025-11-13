// server/routes/logRoutes.js
import express from 'express';
import {
  addLog,
  getLogsByDate,
  updateLog,
  deleteLog,
} from '../controllers/logController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Add a new log
router.post('/', protect, addLog);

// Get logs for a specific date
router.get('/', protect, getLogsByDate);

// Update log by ID
router.put('/:id', protect, updateLog);

// Delete log by ID
router.delete('/:id', protect, deleteLog);

export default router;
