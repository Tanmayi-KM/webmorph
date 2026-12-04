import { getDashboardConfig } from './dashboardConfigService.js';

export const SUGGESTED_TASKS = [
  {
    intent: 'TRANSACTIONS',
    prompt: "Investigate today's failed transactions.",
    examples: ['Check failed payments.', 'Analyze transaction errors.'],
  },
  {
    intent: 'SYSTEM_HEALTH',
    prompt: 'Monitor system health.',
    examples: ['Check CPU usage.', 'Monitor memory and network.'],
  },
  {
    intent: 'PERFORMANCE_REPORT',
    prompt: 'Generate a performance report.',
    examples: ['Analyze system performance.', 'Show performance statistics.'],
  },
  {
    intent: 'URGENT_ISSUES',
    prompt: 'Find urgent issues.',
    examples: ['Show critical alerts.', 'Identify high-priority problems.'],
  },
  {
    intent: 'ACTIVITY_ANALYSIS',
    prompt: 'Analyze recent activities.',
    examples: ['Investigate unusual system behaviour.'],
  },
];

const INTENT_RULES = [
  {
    intent: 'TRANSACTIONS',
    phrases: [
      'failed transaction',
      'failed transactions',
      'failed payment',
      'failed payments',
      'transaction error',
      'transaction errors',
      'payment failure',
      'declined card',
      'checkout fail',
    ],
    keywords: [
      { word: 'transaction', weight: 3.5 },
      { word: 'transactions', weight: 3.5 },
      { word: 'failed', weight: 3 },
      { word: 'failure', weight: 3 },
      { word: 'failures', weight: 3 },
      { word: 'payment', weight: 3 },
      { word: 'payments', weight: 3 },
      { word: 'declined', weight: 2.5 },
      { word: 'gateway', weight: 2 },
      { word: 'refund', weight: 2 },
      { word: 'checkout', weight: 2 },
      { word: 'error', weight: 1.5 },
      { word: 'errors', weight: 1.5 },
      { word: '502', weight: 2 },
      { word: 'stripe', weight: 2 },
      { word: 'billing', weight: 2 },
      { word: 'chargeback', weight: 2.5 },
      { word: 'settlement', weight: 2 },
      { word: 'investigate', weight: 1.2 },
    ],
  },
  {
    intent: 'SYSTEM_HEALTH',
    phrases: [
      'system health',
      'monitor health',
      'cpu usage',
      'memory usage',
      'memory and network',
      'server monitoring',
      'network status',
    ],
    keywords: [
      { word: 'health', weight: 3.5 },
      { word: 'cpu', weight: 3.5 },
      { word: 'memory', weight: 3.5 },
      { word: 'ram', weight: 3 },
      { word: 'network', weight: 3 },
      { word: 'monitor', weight: 2.5 },
      { word: 'monitoring', weight: 2.5 },
      { word: 'server', weight: 2.2 },
      { word: 'servers', weight: 2.2 },
      { word: 'latency', weight: 2.5 },
      { word: 'uptime', weight: 2.5 },
      { word: 'telemetry', weight: 2.5 },
      { word: 'cluster', weight: 2 },
      { word: 'bandwidth', weight: 2 },
      { word: 'slow', weight: 2 },
      { word: 'leak', weight: 2 },
      { word: 'nodes', weight: 2.2 },
      { word: 'system', weight: 1.5 },
    ],
  },
  {
    intent: 'PERFORMANCE_REPORT',
    phrases: [
      'performance report',
      'generate a performance report',
      'generate report',
      'system performance',
      'performance statistics',
      'export metrics',
      'executive summary',
      'download report',
    ],
    keywords: [
      { word: 'report', weight: 4 },
      { word: 'reports', weight: 4 },
      { word: 'performance', weight: 3 },
      { word: 'statistics', weight: 2.5 },
      { word: 'generate', weight: 2.5 },
      { word: 'export', weight: 3 },
      { word: 'download', weight: 2.5 },
      { word: 'csv', weight: 3 },
      { word: 'pdf', weight: 3 },
      { word: 'kpi', weight: 2.5 },
      { word: 'kpis', weight: 2.5 },
      { word: 'summary', weight: 2.5 },
      { word: 'metrics', weight: 2 },
      { word: 'historical', weight: 2 },
      { word: 'quarterly', weight: 2.5 },
      { word: 'sla', weight: 2.2 },
      { word: 'throughput', weight: 2 },
    ],
  },
  {
    intent: 'URGENT_ISSUES',
    phrases: [
      'urgent issue',
      'urgent issues',
      'critical alert',
      'critical alerts',
      'high-priority problem',
      'high priority',
      'production outage',
    ],
    keywords: [
      { word: 'urgent', weight: 4.5 },
      { word: 'critical', weight: 4 },
      { word: 'alert', weight: 3 },
      { word: 'alerts', weight: 3 },
      { word: 'issue', weight: 2.2 },
      { word: 'issues', weight: 2.5 },
      { word: 'problem', weight: 2.2 },
      { word: 'problems', weight: 2.5 },
      { word: 'outage', weight: 3.5 },
      { word: 'emergency', weight: 3.5 },
      { word: 'incident', weight: 3 },
      { word: 'incidents', weight: 3 },
      { word: 'p0', weight: 3.5 },
      { word: 'p1', weight: 3 },
      { word: 'warning', weight: 2 },
      { word: 'warnings', weight: 2 },
      { word: 'priority', weight: 2 },
      { word: 'down', weight: 2.5 },
      { word: 'crash', weight: 3 },
      { word: 'criticality', weight: 2.5 },
    ],
  },
  {
    intent: 'ACTIVITY_ANALYSIS',
    phrases: [
      'recent activity',
      'recent activities',
      'user activity',
      'audit log',
      'audit trail',
      'analyze recent activities',
      'unusual system behaviour',
      'unusual system behavior',
      'unusual behaviour',
      'unusual behavior',
      'system behaviour',
      'system behavior',
    ],
    keywords: [
      { word: 'activity', weight: 3.8 },
      { word: 'activities', weight: 3.8 },
      { word: 'unusual', weight: 3.8 },
      { word: 'behaviour', weight: 3.8 },
      { word: 'behavior', weight: 3.8 },
      { word: 'anomaly', weight: 3.5 },
      { word: 'anomalies', weight: 3.5 },
      { word: 'suspicious', weight: 3.5 },
      { word: 'recent', weight: 2.5 },
      { word: 'audit', weight: 3 },
      { word: 'logs', weight: 2.5 },
      { word: 'log', weight: 2 },
      { word: 'timeline', weight: 2.5 },
      { word: 'session', weight: 2.5 },
      { word: 'sessions', weight: 2.5 },
      { word: 'actors', weight: 2.5 },
      { word: 'login', weight: 2.5 },
      { word: 'spike', weight: 2 },
    ],
  },
];

const RECOMMENDED_ACTIONS_MAP = {
  TRANSACTIONS: [
    'Switch EU checkout traffic to Adyen-EU failover gateway',
    'Execute smart batch retry on recoverable 502 & soft-decline transactions',
    'Sync dual-key webhook signing grace window in AP-SOUTH',
  ],
  SYSTEM_HEALTH: [
    'Inspect eu-west-worker-04 CPU saturation above 75%',
    'Acknowledge Redis cache eviction warning after burst traffic',
    'Review Payment Router p95 latency across EU-WEST-2',
  ],
  PERFORMANCE_REPORT: [
    'Review Q4 SLA compliance (99.94%) and latency gains (-19ms)',
    'Toggle desired report sections and download CSV or PDF executive summary',
    'Compare domain scores against quarterly targets',
  ],
  URGENT_ISSUES: [
    'Shift EU checkout routing away from degraded edge node immediately',
    'Scale payment-webhook-consumers from 6 to 14 pods',
    'Promote standby DB replica-03 to eliminate reporting lag',
  ],
  ACTIVITY_ANALYSIS: [
    'Inspect flagged payment-router v4.18.2 deployment event',
    'Audit burst OAuth token minting from subnet 10.42.8.x',
    'Filter activity stream by Auth and Deployments for unusual behavior',
  ],
};

export function getRecommendedActionsForIntent(intentKey) {
  return RECOMMENDED_ACTIONS_MAP[intentKey] || [];
}

/**
 * Rule-based intent engine isolated behind a provider contract so an external
 * AI/LLM classifier can be plugged into detectIntentFromInput without refactoring callers.
 */
export function detectIntentWithRuleEngine(rawInput) {
  const input = typeof rawInput === 'string' ? rawInput.trim() : '';

  if (!input) {
    return {
      status: 'unclear',
      detectedIntent: 'OVERVIEW',
      intent: 'OVERVIEW',
      frontendId: 'overview',
      confidence: 0,
      alternativeIntents: [],
      matchedKeywords: [],
      message: 'Please enter a task or choose one of the suggested objectives.',
      relevantComponents: [],
      components: [],
      componentPriority: [],
      recommendedActions: [],
      navigationConfiguration: getDashboardConfig('OVERVIEW').navTabs,
      navigation: getDashboardConfig('OVERVIEW').navTabs,
      whyThisLayout: [],
      suggestions: SUGGESTED_TASKS,
    };
  }

  const normalized = input.toLowerCase().replace(/[^\w\s-]/g, ' ');
  const tokens = normalized.replace(/-/g, ' ').split(/\s+/).filter(Boolean);

  const scored = INTENT_RULES.map((rule) => {
    let score = 0;
    const matches = [];

    for (const phrase of rule.phrases) {
      if (normalized.includes(phrase)) {
        score += 5.2;
        matches.push(phrase);
      }
    }

    for (const kw of rule.keywords) {
      if (tokens.includes(kw.word)) {
        score += kw.weight;
        if (!matches.includes(kw.word)) matches.push(kw.word);
      }
    }

    return { intent: rule.intent, score, matches };
  }).sort((a, b) => b.score - a.score);

  const best = scored[0];
  const alternatives = scored
    .slice(1, 3)
    .filter((s) => s.score > 0)
    .map((s) => ({
      intent: s.intent,
      confidence: Math.min(89, Math.max(25, Math.round(40 + s.score * 4))),
      matchedKeywords: s.matches,
    }));

  if (!best || best.score < 2.2) {
    return {
      status: 'unclear',
      detectedIntent: 'OVERVIEW',
      intent: 'OVERVIEW',
      frontendId: 'overview',
      confidence: Math.min(34, Math.round((best?.score || 0) * 12)),
      alternativeIntents: alternatives,
      matchedKeywords: best?.matches || [],
      message: `Your request "${input}" did not match an operational workflow with high confidence. Please clarify your goal or choose one of the suggested tasks below.`,
      relevantComponents: [],
      components: [],
      componentPriority: [],
      recommendedActions: [],
      navigationConfiguration: getDashboardConfig('OVERVIEW').navTabs,
      navigation: getDashboardConfig('OVERVIEW').navTabs,
      whyThisLayout: [],
      suggestions: SUGGESTED_TASKS,
    };
  }

  const config = getDashboardConfig(best.intent);
  const confidence = Math.min(98, Math.max(74, Math.round(68 + best.score * 4.1)));

  return {
    status: 'matched',
    detectedIntent: best.intent,
    intent: best.intent,
    frontendId: config.id,
    confidence,
    alternativeIntents: alternatives,
    matchedKeywords: best.matches,
    message: `Intent classified as "${config.shortLabel}" (${confidence}% confidence).`,
    relevantComponents: config.components,
    components: config.components,
    componentPriority: config.components.map((c) => ({
      id: c.id,
      title: c.title,
      priority: c.priority,
      visible: c.visible,
      order: c.order,
    })),
    recommendedActions: RECOMMENDED_ACTIONS_MAP[best.intent] || [],
    navigationConfiguration: config.navTabs,
    navigation: config.navTabs,
    whyThisLayout: config.whyThisLayout,
    suggestions: [],
  };
}

export function detectIntentFromInput(rawInput, _options = {}) {
  // Extensible hook point for future AI/LLM intent provider
  return detectIntentWithRuleEngine(rawInput);
}
