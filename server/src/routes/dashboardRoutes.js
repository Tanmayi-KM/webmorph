import { Router } from 'express';
import {
  transformDashboard,
  getTransactionsData,
  getSystemHealthData,
  getPerformanceData,
  getUrgentIssuesData,
  getRecentActivitiesData,
} from '../controllers/dashboardController.js';

const router = Router();

router.post('/transform', transformDashboard);
router.get('/transactions', getTransactionsData);
router.get('/system-health', getSystemHealthData);
router.get('/performance', getPerformanceData);
router.get('/urgent-issues', getUrgentIssuesData);
router.get('/activity', getRecentActivitiesData);
router.get('/recent-activities', getRecentActivitiesData);

export default router;
