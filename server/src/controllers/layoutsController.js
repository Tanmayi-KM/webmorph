import prisma from '../config/prisma.js';
import { requireNonEmptyString } from '../middleware/validate.js';
import { getDashboardConfig, normalizeIntentKey } from '../services/dashboardConfigService.js';

function parseJsonSafe(raw, fallback) {
  try {
    return JSON.parse(raw || '') ?? fallback;
  } catch {
    return fallback;
  }
}

export async function saveLayoutConfiguration(req, res, next) {
  try {
    const name = requireNonEmptyString(req.body?.name, 'name', 120);
    const intent = normalizeIntentKey(
      requireNonEmptyString(req.body?.intent || 'OVERVIEW', 'intent', 80)
    );
    const isCompact = Boolean(req.body?.isCompact);
    const pinnedComponents = Array.isArray(req.body?.pinnedComponents)
      ? req.body.pinnedComponents.filter((item) => typeof item === 'string').slice(0, 20)
      : [];

    const config = getDashboardConfig(intent, {
      displaySettings: { compactMode: isCompact },
      pinnedComponents,
    });

    const saved = await prisma.userSavedConfiguration.create({
      data: {
        name,
        intent,
        layoutName: config.layoutName,
        layoutConfig: JSON.stringify(req.body?.layoutConfig || config),
        isCompact,
        pinnedComponents: JSON.stringify(pinnedComponents),
      },
    });

    await prisma.activityHistory.create({
      data: {
        activityType: 'LAYOUT_SAVED',
        activityDescription: `Saved configuration "${name}" for intent ${intent}`,
      },
    });

    res.status(201).json({
      success: true,
      savedConfiguration: {
        ...saved,
        layoutConfig: parseJsonSafe(saved.layoutConfig, {}),
        pinnedComponents: parseJsonSafe(saved.pinnedComponents, []),
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function getLayouts(req, res, next) {
  try {
    const rawLimit = Number(req.query?.limit);
    const limit = Number.isFinite(rawLimit) && rawLimit > 0 && rawLimit <= 50 ? Math.floor(rawLimit) : 12;

    const [savedRows, historyRows] = await Promise.all([
      prisma.userSavedConfiguration.findMany({
        orderBy: { createdAt: 'desc' },
        take: limit,
      }),
      prisma.dashboardLayout.findMany({
        orderBy: { createdAt: 'desc' },
        take: limit,
      }),
    ]);

    res.json({
      success: true,
      savedConfigurations: savedRows.map((row) => ({
        ...row,
        layoutConfig: parseJsonSafe(row.layoutConfig, {}),
        pinnedComponents: parseJsonSafe(row.pinnedComponents, []),
      })),
      layoutHistory: historyRows.map((row) => ({
        ...row,
        configJson: parseJsonSafe(row.configJson, {}),
      })),
    });
  } catch (err) {
    next(err);
  }
}
