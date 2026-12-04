import { Router } from 'express';
import { downloadReport, generateReport } from '../controllers/reportController.js';

const router = Router();
router.get('/download', downloadReport);
router.post('/generate', generateReport);

export default router;
