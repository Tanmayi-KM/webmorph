import { Router } from 'express';
import { detectIntent } from '../controllers/intentController.js';

const router = Router();
router.post('/detect', detectIntent);

export default router;
