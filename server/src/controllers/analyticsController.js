import prisma from '../config/prisma.js';

function parseConfigJson(raw) {
  try {
    return JSON.parse(raw || '{}');
  } catch {
    return {};
  }
}

export async function getAnalytics(_req, res, next) {
  try {
    const [tasks, layouts, feedback, activities] = await Promise.all([
      prisma.userTask.findMany({ orderBy: { createdAt: 'desc' }, take: 100 }),
      prisma.dashboardLayout.findMany({ orderBy: { createdAt: 'desc' }, take: 100 }),
      prisma.feedback.findMany({ orderBy: { createdAt: 'desc' }, take: 100 }),
      prisma.activityHistory.findMany({ orderBy: { createdAt: 'desc' }, take: 25 }),
    ]);

    // Aggregate intent frequency from stored UserTask records (and layout transforms)
    const intentMap = new Map();
    for (const t of tasks) {
      intentMap.set(t.detectedIntent, (intentMap.get(t.detectedIntent) || 0) + 1);
    }
    if (intentMap.size === 0) {
      for (const l of layouts) {
        intentMap.set(l.intent, (intentMap.get(l.intent) || 0) + 1);
      }
    }

    const frequentIntents = Array.from(intentMap.entries())
      .map(([intent, count]) => ({ intent, count }))
      .sort((a, b) => b.count - a.count);

    // Aggregate most used visible dashboard components from stored DashboardLayout snapshots
    const compMap = new Map();
    for (const layout of layouts) {
      const cfg = parseConfigJson(layout.configJson);
      const comps = Array.isArray(cfg.components) ? cfg.components : [];
      for (const c of comps) {
        if (c.visible !== false && c.title) {
          compMap.set(c.title, (compMap.get(c.title) || 0) + 1);
        }
      }
    }

    const topComponents = Array.from(compMap.entries())
      .map(([component, count]) => ({ component, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    const feedbackStats = {
      total: feedback.length,
      helpful: feedback.filter((f) => f.rating === 'helpful').length,
      notHelpful: feedback.filter((f) => f.rating === 'not_helpful').length,
      notes: feedback.filter((f) => f.rating === 'note').length,
    };

    res.json({
      success: true,
      isLiveApplicationData: true,
      summary: {
        totalTasks: tasks.length,
        totalTransformations: layouts.length,
        totalFeedback: feedback.length,
        totalActivities: activities.length,
      },
      frequentIntents,
      topComponents,
      feedbackStats,
      recentTasks: tasks.slice(0, 10),
      recentActivities: activities.slice(0, 12),
    });
  } catch (err) {
    next(err);
  }
}
