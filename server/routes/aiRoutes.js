import express from 'express';
import { askAssistant, getAiHealth } from '../controllers/aiController.js';
import { optionalProtect } from '../middleware/auth.js';

const router = express.Router();

router.get('/health', getAiHealth);
router.post('/chat', optionalProtect, askAssistant);

export default router;
