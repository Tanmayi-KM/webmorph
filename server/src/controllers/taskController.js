import prisma from '../config/prisma.js';
import { requireNonEmptyString } from '../middleware/validate.js';
import { normalizeIntentKey } from '../services/dashboardConfigService.js';

export async function createTask(req, res, next) {
  try {
    const userInput = requireNonEmptyString(req.body?.userInput, 'userInput', 400);
    const detectedIntent = normalizeIntentKey(
      requireNonEmptyString(req.body?.detectedIntent, 'detectedIntent', 80)
    );
    const confidence =
      typeof req.body?.confidence === 'number' && Number.isFinite(req.body.confidence)
        ? Math.max(0, Math.min(100, Math.round(req.body.confidence)))
        : 0;

    const task = await prisma.userTask.create({
      data: {
        userInput,
        detectedIntent,
        confidence,
      },
    });

    await prisma.activityHistory.create({
      data: {
        activityType: 'TASK_SAVED',
        activityDescription: `Saved task "${userInput}" -> ${detectedIntent}`,
      },
    });

    res.status(201).json({
      success: true,
      task,
    });
  } catch (err) {
    next(err);
  }
}

export async function getTasks(req, res, next) {
  try {
    const rawLimit = Number(req.query?.limit);
    const limit = Number.isFinite(rawLimit) && rawLimit > 0 && rawLimit <= 50 ? Math.floor(rawLimit) : 12;

    const [tasks, activities] = await Promise.all([
      prisma.userTask.findMany({
        orderBy: { createdAt: 'desc' },
        take: limit,
      }),
      prisma.activityHistory.findMany({
        orderBy: { createdAt: 'desc' },
        take: limit,
      }),
    ]);

    res.json({
      success: true,
      tasks,
      activities,
    });
  } catch (err) {
    next(err);
  }
}
