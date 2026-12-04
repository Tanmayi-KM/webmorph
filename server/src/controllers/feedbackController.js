import prisma from '../config/prisma.js';
import { ApiError } from '../utils/ApiError.js';
import { optionalString, requireNonEmptyString } from '../middleware/validate.js';
import { normalizeIntentKey } from '../services/dashboardConfigService.js';

const VALID_RATINGS = new Set(['helpful', 'not_helpful', 'note']);

export async function createFeedback(req, res, next) {
  try {
    const selectedIntent = normalizeIntentKey(
      requireNonEmptyString(req.body?.selectedIntent || 'OVERVIEW', 'selectedIntent', 80)
    );
    const rating = requireNonEmptyString(req.body?.rating, 'rating', 32).toLowerCase();

    if (!VALID_RATINGS.has(rating)) {
      throw new ApiError(400, '"rating" must be one of: helpful, not_helpful, note.');
    }

    const feedbackMessage = optionalString(req.body?.feedbackMessage, 'feedbackMessage', 600);

    const feedback = await prisma.feedback.create({
      data: {
        selectedIntent,
        rating,
        feedbackMessage,
      },
    });

    await prisma.activityHistory.create({
      data: {
        activityType: 'FEEDBACK_RECORDED',
        activityDescription: `Feedback (${rating}) on ${selectedIntent}${feedbackMessage ? `: "${feedbackMessage}"` : ''}`,
      },
    });

    res.status(201).json({
      success: true,
      feedback,
    });
  } catch (err) {
    next(err);
  }
}

export async function getFeedback(req, res, next) {
  try {
    const rawLimit = Number(req.query?.limit);
    const limit = Number.isFinite(rawLimit) && rawLimit > 0 && rawLimit <= 50 ? Math.floor(rawLimit) : 20;

    const records = await prisma.feedback.findMany({
      orderBy: { createdAt: 'desc' },
      take: limit,
    });

    res.json({
      success: true,
      records,
    });
  } catch (err) {
    next(err);
  }
}
