import express from 'express';
import { generateRecommendations } from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/recommend', protect, generateRecommendations);

export default router;
