import express from 'express';
import { addLog, getLogsByDate } from '../controllers/logController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Add a log
router.post('/', protect, addLog);

// Get logs for a specific date
router.get('/', protect, getLogsByDate);

export default router; // ✅ default export for ES modules
