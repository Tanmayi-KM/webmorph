import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import healthRoutes from './routes/healthRoutes.js';
import intentRoutes from './routes/intentRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import feedbackRoutes from './routes/feedbackRoutes.js';
import preferencesRoutes from './routes/preferencesRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import layoutRoutes from './routes/layoutRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import { notFoundHandler } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.corsOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  })
);

app.use(express.json({ limit: '1mb' }));

// Handle malformed JSON request bodies cleanly
app.use((err, _req, _res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    err.statusCode = 400;
    err.message = 'Malformed JSON payload.';
  }
  next(err);
});

app.get('/', (_req, res) => {
  res.json({
    service: 'WebMorph Backend API',
    status: 'running',
    healthEndpoint: '/api/health',
  });
});

app.use('/api/health', healthRoutes);
app.use('/api/intent', intentRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/preferences', preferencesRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/layouts', layoutRoutes);
app.use('/api/analytics', analyticsRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
