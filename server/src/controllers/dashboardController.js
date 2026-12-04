import prisma from '../config/prisma.js';
import { ApiError } from '../utils/ApiError.js';
import { optionalString } from '../middleware/validate.js';
import { detectIntentFromInput, getRecommendedActionsForIntent } from '../services/intentDetectionService.js';
import { getDashboardConfig, normalizeIntentKey } from '../services/dashboardConfigService.js';
import {
  getTransactionsDashboardData,
  getSystemHealthDashboardData,
  getPerformanceDashboardData,
  getUrgentIssuesDashboardData,
  getRecentActivitiesDashboardData,
  getDashboardDataByIntent,
} from '../services/dashboardDataService.js';

function parseJsonSafe(raw, fallback) {
  try {
    return JSON.parse(raw || '') ?? fallback;
  } catch {
    return fallback;
  }
}

export async function transformDashboard(req, res, next) {
  try {
    const rawInput = optionalString(req.body?.input, 'input', 400);
    const rawIntent = optionalString(req.body?.intent, 'intent', 80);

    if (!rawInput && !rawIntent) {
      throw new ApiError(400, 'Provide either "input" or "intent" to transform the dashboard.');
    }

    const prefRow = await prisma.userPreference.findUnique({ where: { userKey: 'demo-user' } });
    const preferences = prefRow
      ? {
          preferredLayout: prefRow.preferredLayout,
          displaySettings: parseJsonSafe(prefRow.displaySettings, {}),
          pinnedComponents: parseJsonSafe(prefRow.pinnedComponents, []),
        }
      : null;

    let detection;
    if (rawInput) {
      detection = detectIntentFromInput(rawInput);
    } else {
      const normalized = normalizeIntentKey(rawIntent);
      const cfg = getDashboardConfig(normalized, preferences);
      detection = {
        status: 'matched',
        detectedIntent: normalized,
        intent: normalized,
        frontendId: cfg.id,
        confidence: 95,
        alternativeIntents: [],
        matchedKeywords: [],
        message: `Dashboard transformed directly to "${cfg.shortLabel}".`,
        whyThisLayout: cfg.whyThisLayout,
        suggestions: [],
      };
    }

    if (detection.status === 'unclear') {
      return res.json({
        success: true,
        status: 'unclear',
        intent: 'OVERVIEW',
        frontendId: 'overview',
        confidence: detection.confidence,
        alternativeIntents: detection.alternativeIntents || [],
        matchedKeywords: detection.matchedKeywords,
        message: detection.message,
        suggestions: detection.suggestions,
        configuration: getDashboardConfig('OVERVIEW', preferences),
        data: getDashboardDataByIntent('OVERVIEW'),
      });
    }

    const configuration = getDashboardConfig(detection.intent, preferences);
    const data = getDashboardDataByIntent(detection.intent);

    // Record layout snapshot for "Restore Previous Layout" and Analytics
    await Promise.all([
      prisma.dashboardLayout.create({
        data: {
          intent: detection.intent,
          layoutName: configuration.layoutName,
          configJson: JSON.stringify({
            id: configuration.id,
            components: configuration.components,
            navTabs: configuration.navTabs,
          }),
          userInput: rawInput || configuration.prompt,
        },
      }),
      prisma.activityHistory.create({
        data: {
          activityType: 'DASHBOARD_TRANSFORM',
          activityDescription: `Transformed dashboard to ${configuration.layoutName} (${detection.intent})`,
        },
      }),
    ]);

    res.json({
      success: true,
      status: 'matched',
      intent: detection.intent,
      frontendId: configuration.id,
      confidence: detection.confidence,
      alternativeIntents: detection.alternativeIntents || [],
      matchedKeywords: detection.matchedKeywords,
      message: detection.message,
      whyThisLayout: configuration.whyThisLayout,
      recommendedActions:
        detection.recommendedActions?.length > 0
          ? detection.recommendedActions
          : getRecommendedActionsForIntent(detection.intent),
      suggestions: [],
      configuration,
      data,
    });
  } catch (err) {
    next(err);
  }
}

export async function getTransactionsData(_req, res) {
  res.json({
    success: true,
    intent: 'TRANSACTIONS',
    ...getTransactionsDashboardData(),
  });
}

export async function getSystemHealthData(_req, res) {
  res.json({
    success: true,
    intent: 'SYSTEM_HEALTH',
    ...getSystemHealthDashboardData(),
  });
}

export async function getPerformanceData(_req, res) {
  res.json({
    success: true,
    intent: 'PERFORMANCE_REPORT',
    ...getPerformanceDashboardData(),
  });
}

export async function getUrgentIssuesData(_req, res) {
  res.json({
    success: true,
    intent: 'URGENT_ISSUES',
    ...getUrgentIssuesDashboardData(),
  });
}

export async function getRecentActivitiesData(_req, res) {
  res.json({
    success: true,
    intent: 'ACTIVITY_ANALYSIS',
    ...getRecentActivitiesDashboardData(),
  });
}
