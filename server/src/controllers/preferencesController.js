import prisma from '../config/prisma.js';
import { ApiError } from '../utils/ApiError.js';
import { normalizeIntentKey } from '../services/dashboardConfigService.js';

const DEFAULT_SETTINGS = {
  compactMode: false,
  actionFirst: false,
  confidenceBoost: 0,
  theme: 'dark',
};

function parseSettings(raw) {
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw || '{}') };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function parsePinned(raw) {
  try {
    const parsed = JSON.parse(raw || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function getPreferences(_req, res, next) {
  try {
    let pref = await prisma.userPreference.findUnique({
      where: { userKey: 'demo-user' },
    });

    if (!pref) {
      pref = await prisma.userPreference.create({
        data: {
          userKey: 'demo-user',
          preferredLayout: 'OVERVIEW',
          displaySettings: JSON.stringify(DEFAULT_SETTINGS),
          pinnedComponents: '[]',
        },
      });
    }

    res.json({
      success: true,
      preference: {
        id: pref.id,
        preferredLayout: pref.preferredLayout,
        displaySettings: parseSettings(pref.displaySettings),
        pinnedComponents: parsePinned(pref.pinnedComponents),
        updatedAt: pref.updatedAt,
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function updatePreferences(req, res, next) {
  try {
    const existing = await prisma.userPreference.findUnique({
      where: { userKey: 'demo-user' },
    });

    const currentSettings = parseSettings(existing?.displaySettings);
    const currentPinned = parsePinned(existing?.pinnedComponents);
    const incomingSettings = req.body?.displaySettings;
    const incomingPinned = req.body?.pinnedComponents;

    if (
      incomingSettings !== undefined &&
      (typeof incomingSettings !== 'object' || incomingSettings === null || Array.isArray(incomingSettings))
    ) {
      throw new ApiError(400, '"displaySettings" must be a JSON object.');
    }

    if (incomingPinned !== undefined && !Array.isArray(incomingPinned)) {
      throw new ApiError(400, '"pinnedComponents" must be an array of component IDs.');
    }

    const nextTheme =
      incomingSettings?.theme === 'light' || incomingSettings?.theme === 'dark'
        ? incomingSettings.theme
        : currentSettings.theme;

    const nextSettings = {
      compactMode:
        typeof incomingSettings?.compactMode === 'boolean'
          ? incomingSettings.compactMode
          : currentSettings.compactMode,
      actionFirst:
        typeof incomingSettings?.actionFirst === 'boolean'
          ? incomingSettings.actionFirst
          : currentSettings.actionFirst,
      confidenceBoost:
        typeof incomingSettings?.confidenceBoost === 'number' && Number.isFinite(incomingSettings.confidenceBoost)
          ? Math.max(0, Math.min(10, Math.round(incomingSettings.confidenceBoost)))
          : currentSettings.confidenceBoost,
      theme: nextTheme,
    };

    const nextPinned =
      incomingPinned !== undefined
        ? incomingPinned.filter((item) => typeof item === 'string').slice(0, 20)
        : currentPinned;

    const nextLayout = req.body?.preferredLayout
      ? normalizeIntentKey(req.body.preferredLayout)
      : existing?.preferredLayout || 'OVERVIEW';

    const updated = await prisma.userPreference.upsert({
      where: { userKey: 'demo-user' },
      update: {
        preferredLayout: nextLayout,
        displaySettings: JSON.stringify(nextSettings),
        pinnedComponents: JSON.stringify(nextPinned),
      },
      create: {
        userKey: 'demo-user',
        preferredLayout: nextLayout,
        displaySettings: JSON.stringify(nextSettings),
        pinnedComponents: JSON.stringify(nextPinned),
      },
    });

    await prisma.activityHistory.create({
      data: {
        activityType: 'PREFERENCES_UPDATED',
        activityDescription: `Updated layout=${nextLayout}, compact=${nextSettings.compactMode}, actionFirst=${nextSettings.actionFirst}, theme=${nextSettings.theme}`,
      },
    });

    res.json({
      success: true,
      preference: {
        id: updated.id,
        preferredLayout: updated.preferredLayout,
        displaySettings: nextSettings,
        pinnedComponents: nextPinned,
        updatedAt: updated.updatedAt,
      },
    });
  } catch (err) {
    next(err);
  }
}
