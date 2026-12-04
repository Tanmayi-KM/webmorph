import prisma from '../config/prisma.js';
import { requireNonEmptyString } from '../middleware/validate.js';
import { detectIntentFromInput } from '../services/intentDetectionService.js';

export async function detectIntent(req, res, next) {
  try {
    const input = requireNonEmptyString(req.body?.input, 'input', 400);
    const result = detectIntentFromInput(input);

    await prisma.activityHistory.create({
      data: {
        activityType: 'INTENT_DETECTION',
        activityDescription: `Detected ${result.intent} (${result.confidence}%) for input: "${input}"`,
      },
    });

    res.json({
      success: true,
      ...result,
    });
  } catch (err) {
    next(err);
  }
}
