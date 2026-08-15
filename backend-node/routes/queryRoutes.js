import express from 'express';
import { askQuestion } from '../controllers/queryController.js';

const router = express.Router();

// Route: POST /api/v1/queries/ask
router.post('/ask', askQuestion);

export default router;