import { Router } from 'express';
import { saveLayoutConfiguration, getLayouts } from '../controllers/layoutsController.js';

const router = Router();
router.post('/save', saveLayoutConfiguration);
router.get('/', getLayouts);

export default router;
