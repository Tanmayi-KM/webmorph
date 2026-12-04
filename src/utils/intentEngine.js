export const SAMPLE_TASKS = [
  {
    id: 'failed_transactions',
    prompt: "Investigate today's failed transactions.",
    shortLabel: 'Failed Transactions',
    category: 'Diagnostics & Forensics',
    layoutName: 'Forensic Split-Pane Workspace',
    density: 'High Diagnostic Density',
    urgencyLevel: 'Elevated',
    navTabs: [
      { id: 'all', label: 'Transaction Forensics' },
      { id: 'root_cause', label: 'Root Cause Trace' },
      { id: 'events', label: 'Correlated Events' },
      { id: 'resolution', label: 'Resolution Queue' },
    ],
    primaryFocus: 'Failed Transactions, Gateway Error Signatures & Rapid Retry Controls',
    accentColor: '#f43f5e',
    priorities: [
      { component: 'Failed Transactions Table', tier: 'P1 — Elevated', reason: 'Primary investigation target' },
      { component: 'Root Cause Analysis', tier: 'P1 — Elevated', reason: 'Bound to selected failure trace' },
      { component: 'Resolution Suggestions', tier: 'P1 — Actionable', reason: 'Immediate remediation controls' },
      { component: 'Transaction Statistics', tier: 'P2 — Summary Strip', reason: 'Context on failure rate & revenue risk' },
      { component: 'Related Events & History', tier: 'P2 — Correlated', reason: 'Deployment & webhook timeline' },
      { component: 'CPU / Report Export', tier: 'Hidden', reason: 'Irrelevant to payment forensics' },
    ],
  },
  {
    id: 'system_health',
    prompt: 'Monitor system health.',
    shortLabel: 'System Health',
    category: 'Infrastructure Telemetry',
    layoutName: '12-Column Live Telemetry Grid',
    density: 'Balanced Real-Time Density',
    urgencyLevel: 'Normal Ops',
    navTabs: [
      { id: 'all', label: 'Cluster Overview' },
      { id: 'compute', label: 'CPU & Memory' },
      { id: 'network', label: 'Network & Latency' },
      { id: 'alerts', label: 'Active Alerts' },
    ],
    primaryFocus: 'CPU Load, Memory Heap, Network Throughput & Active Infrastructure Alerts',
    accentColor: '#22d3ee',
    priorities: [
      { component: 'System Health Overview', tier: 'P1 — Top Banner', reason: 'Global SLA & regional node status' },
      { component: 'CPU & Memory Telemetry', tier: 'P1 — Live Charts', reason: 'Core compute saturation metrics' },
      { component: 'Network Status', tier: 'P1 — Real-Time', reason: 'Throughput & p95 latency visibility' },
      { component: 'Active Alerts & Perf Monitor', tier: 'P2 — Watchlist', reason: 'Threshold breaches & service I/O' },
      { component: 'Report Builder / Audit Logs', tier: 'Hidden', reason: 'Deferred outside ops monitoring' },
    ],
  },
  {
    id: 'performance_report',
    prompt: 'Generate a performance report.',
    shortLabel: 'Performance Report',
    category: 'Executive Analytics & Export',
    layoutName: 'Executive Document & Export Studio',
    density: 'Low-Clutter Presentation Density',
    urgencyLevel: 'Analytical',
    navTabs: [
      { id: 'all', label: 'Executive Report' },
      { id: 'metrics', label: 'KPI Breakdown' },
      { id: 'visuals', label: 'Visualizations' },
      { id: 'export', label: 'Export & Download' },
    ],
    primaryFocus: 'Executive Summary, Period KPIs, Comparative Charts & Report Download',
    accentColor: '#3b82f6',
    priorities: [
      { component: 'Performance Summary', tier: 'P1 — Executive Lead', reason: 'High-level narrative & QoQ takeaways' },
      { component: 'Important Metrics Strip', tier: 'P1 — Headline KPIs', reason: 'Board-ready SLA, conversion & throughput' },
      { component: 'Data Visualization Studio', tier: 'P1 — Comparative', reason: 'Trend & efficiency charts' },
      { component: 'Report Generation & Download', tier: 'P1 — Sticky Action', reason: 'Direct CSV / JSON / Summary export' },
      { component: 'Raw Stack Traces / Alerts', tier: 'Hidden', reason: 'Removed to keep report clean' },
    ],
  },
  {
    id: 'urgent_issues',
    prompt: 'Find urgent issues.',
    shortLabel: 'Urgent Issues',
    category: 'Incident Command & Triage',
    layoutName: 'High-Contrast Incident War-Room',
    density: 'Action-First Triage Density',
    urgencyLevel: 'Critical (P0/P1)',
    navTabs: [
      { id: 'all', label: 'Command Center' },
      { id: 'critical', label: 'Critical Alerts' },
      { id: 'issues', label: 'High-Priority Queue' },
      { id: 'runbook', label: 'Recommended Actions' },
    ],
    primaryFocus: 'Critical P0 Alerts, Blast Radius Triage & Interactive Mitigation Runbooks',
    accentColor: '#f97316',
    priorities: [
      { component: 'Critical Alerts Banner', tier: 'P0 — Full-Width Top', reason: 'Immediate SLA breach visibility' },
      { component: 'Recommended Actions Runbook', tier: 'P1 — Actionable', reason: 'Step-by-step incident mitigation' },
      { component: 'High-Priority Issues', tier: 'P1 — Triage List', reason: 'Sorted by blast radius & impact' },
      { component: 'System Warnings', tier: 'P2 — Secondary', reason: 'Degraded dependencies watchlist' },
      { component: 'Historical Reports / Activity', tier: 'Hidden', reason: 'Eliminated to reduce cognitive load' },
    ],
  },
  {
    id: 'recent_activities',
    prompt: 'Analyze recent activities.',
    altPrompt: 'Investigate unusual system behaviour.',
    shortLabel: 'Activity & Anomaly Analysis',
    category: 'Behavioral & Audit Stream',
    layoutName: 'Chronological Stream + Anomaly Radar',
    density: 'Stream-Focused Density',
    urgencyLevel: 'Exploratory',
    navTabs: [
      { id: 'all', label: 'Activity Stream' },
      { id: 'velocity', label: 'Hourly Velocity' },
      { id: 'actors', label: 'Top Actors' },
      { id: 'anomalies', label: 'Unusual Behaviour' },
    ],
    primaryFocus: 'Live Event Timeline, Actor Distribution & Unusual System Behavior Signals',
    accentColor: '#10b981',
    priorities: [
      { component: 'Recent Activity Timeline', tier: 'P1 — Main Feed', reason: 'Filterable chronological audit log' },
      { component: 'Activity Velocity Chart', tier: 'P1 — Temporal', reason: 'Spikes across auth, API & deploys' },
      { component: 'Active Actors & Sessions', tier: 'P2 — Sidebar', reason: 'User & service-account breakdown' },
      { component: 'Unusual Behaviour & Anomalies', tier: 'P1 — Highlighted', reason: 'Unusual access or burst patterns' },
      { component: 'Payment Retries / Report Export', tier: 'Hidden', reason: 'Outside audit scope' },
    ],
  },
];

export const EXAMPLE_PROMPTS = [
  "Investigate today's failed transactions.",
  'Monitor system health.',
  'Generate a performance report.',
  'Find urgent issues.',
  'Analyze recent activities.',
  'Investigate unusual system behaviour.',
];

export const DEFAULT_BLUEPRINT = {
  id: 'overview',
  prompt: 'Default Platform Overview',
  shortLabel: 'Default Overview',
  category: 'Static Baseline Layout',
  layoutName: 'Standard Neutral Multi-Purpose Grid',
  density: 'Neutral Baseline',
  urgencyLevel: 'Standby',
  navTabs: [
    { id: 'all', label: 'Platform Overview' },
    { id: 'modules', label: 'Available Modules' },
  ],
  primaryFocus: 'Awaiting user objective to morph information hierarchy and controls',
  accentColor: '#38bdf8',
  priorities: [
    { component: 'Intent Prompt Bar', tier: 'P1 — Primary', reason: 'Captures natural language objective' },
    { component: 'Balanced Summary Tiles', tier: 'P2 — Neutral', reason: 'Static equal-weight metrics' },
  ],
};

const INTENT_RULES = [
  {
    id: 'failed_transactions',
    phrases: ['failed transaction', 'failed payment', 'payment failure', 'transaction error', 'declined card', 'checkout fail'],
    keywords: [
      { word: 'transaction', weight: 3 },
      { word: 'transactions', weight: 3 },
      { word: 'failed', weight: 3 },
      { word: 'failure', weight: 3 },
      { word: 'failures', weight: 3 },
      { word: 'payment', weight: 3 },
      { word: 'payments', weight: 3 },
      { word: 'declined', weight: 2.5 },
      { word: 'gateway', weight: 2 },
      { word: 'refund', weight: 2 },
      { word: 'charge', weight: 2 },
      { word: 'checkout', weight: 2 },
      { word: 'investigate', weight: 1.5 },
      { word: '502', weight: 2 },
      { word: 'stripe', weight: 2 },
      { word: 'billing', weight: 2 },
    ],
  },
  {
    id: 'system_health',
    phrases: ['system health', 'server status', 'monitor health', 'cpu usage', 'memory usage', 'network status'],
    keywords: [
      { word: 'health', weight: 3.5 },
      { word: 'system', weight: 2 },
      { word: 'monitor', weight: 2.5 },
      { word: 'monitoring', weight: 2.5 },
      { word: 'cpu', weight: 3 },
      { word: 'memory', weight: 3 },
      { word: 'ram', weight: 2.5 },
      { word: 'network', weight: 3 },
      { word: 'latency', weight: 2.5 },
      { word: 'uptime', weight: 2.5 },
      { word: 'server', weight: 2 },
      { word: 'servers', weight: 2 },
      { word: 'infrastructure', weight: 2.5 },
      { word: 'telemetry', weight: 2.5 },
      { word: 'cluster', weight: 2 },
      { word: 'bandwidth', weight: 2 },
    ],
  },
  {
    id: 'performance_report',
    phrases: ['performance report', 'generate report', 'export metrics', 'executive summary', 'download report'],
    keywords: [
      { word: 'report', weight: 3.5 },
      { word: 'reports', weight: 3.5 },
      { word: 'generate', weight: 2.5 },
      { word: 'export', weight: 3 },
      { word: 'download', weight: 2.5 },
      { word: 'pdf', weight: 2.5 },
      { word: 'csv', weight: 2.5 },
      { word: 'performance', weight: 2 },
      { word: 'kpi', weight: 2.5 },
      { word: 'kpis', weight: 2.5 },
      { word: 'summary', weight: 2.5 },
      { word: 'quarterly', weight: 2.5 },
      { word: 'monthly', weight: 2 },
      { word: 'metrics', weight: 2 },
      { word: 'chart', weight: 1.5 },
      { word: 'analytics', weight: 2 },
    ],
  },
  {
    id: 'urgent_issues',
    phrases: ['urgent issue', 'urgent issues', 'critical alert', 'critical alerts', 'production outage', 'high priority'],
    keywords: [
      { word: 'urgent', weight: 4 },
      { word: 'critical', weight: 3.5 },
      { word: 'issue', weight: 2 },
      { word: 'issues', weight: 2.5 },
      { word: 'alert', weight: 3 },
      { word: 'alerts', weight: 3 },
      { word: 'outage', weight: 3.5 },
      { word: 'down', weight: 2.5 },
      { word: 'emergency', weight: 3.5 },
      { word: 'incident', weight: 3 },
      { word: 'p0', weight: 3.5 },
      { word: 'p1', weight: 3 },
      { word: 'broken', weight: 2.5 },
      { word: 'severity', weight: 2.5 },
      { word: 'priority', weight: 2 },
      { word: 'warning', weight: 2 },
      { word: 'warnings', weight: 2 },
    ],
  },
  {
    id: 'recent_activities',
    phrases: [
      'recent activity',
      'recent activities',
      'user activity',
      'audit log',
      'audit trail',
      'analyze activity',
      'unusual system behaviour',
      'unusual system behavior',
      'unusual behaviour',
      'unusual behavior',
    ],
    keywords: [
      { word: 'activity', weight: 3.5 },
      { word: 'activities', weight: 3.5 },
      { word: 'unusual', weight: 3.8 },
      { word: 'behaviour', weight: 3.8 },
      { word: 'behavior', weight: 3.8 },
      { word: 'anomaly', weight: 3.5 },
      { word: 'recent', weight: 2.5 },
      { word: 'analyze', weight: 2 },
      { word: 'audit', weight: 3 },
      { word: 'logs', weight: 2.5 },
      { word: 'log', weight: 2 },
      { word: 'user', weight: 2 },
      { word: 'users', weight: 2 },
      { word: 'timeline', weight: 2.5 },
      { word: 'session', weight: 2.5 },
      { word: 'sessions', weight: 2.5 },
      { word: 'events', weight: 2 },
      { word: 'history', weight: 2 },
      { word: 'login', weight: 2.5 },
    ],
  },
];

export function detectUserIntent(rawInput) {
  const input = (rawInput || '').trim();
  if (!input) {
    return {
      status: 'empty',
      intentId: 'overview',
      confidence: 0,
      matchedKeywords: [],
      blueprint: DEFAULT_BLUEPRINT,
      message: 'Please enter a task or choose one of the suggested objectives below.',
    };
  }

  const normalized = input.toLowerCase().replace(/[^\w\s]/g, ' ');
  const tokens = normalized.split(/\s+/).filter(Boolean);

  // Exact match check for sample tasks
  const exactSample = SAMPLE_TASKS.find(
    (t) => t.prompt.toLowerCase().replace(/[^\w\s]/g, '').trim() === normalized.trim()
  );
  if (exactSample) {
    return {
      status: 'matched',
      intentId: exactSample.id,
      confidence: 98,
      matchedKeywords: tokens.slice(0, 4),
      blueprint: exactSample,
      message: `Detected "${exactSample.shortLabel}" intent via direct objective match.`,
    };
  }

  let best = { id: null, score: 0, matches: [] };

  for (const rule of INTENT_RULES) {
    let score = 0;
    const matches = [];

    for (const phrase of rule.phrases) {
      if (normalized.includes(phrase)) {
        score += 5;
        matches.push(phrase);
      }
    }

    for (const kw of rule.keywords) {
      if (tokens.includes(kw.word)) {
        score += kw.weight;
        if (!matches.includes(kw.word)) matches.push(kw.word);
      }
    }

    if (score > best.score) {
      best = { id: rule.id, score, matches };
    }
  }

  if (!best.id || best.score < 2.2) {
    return {
      status: 'unclear',
      intentId: 'overview',
      confidence: Math.min(34, Math.round(best.score * 12)),
      matchedKeywords: best.matches,
      blueprint: DEFAULT_BLUEPRINT,
      message: `Your objective "${input}" did not match a specific operational workflow with high confidence. Please select one of the suggested tasks below or include keywords like "failed transactions", "system health", "performance report", "urgent issues", or "recent activities".`,
    };
  }

  const blueprint = SAMPLE_TASKS.find((t) => t.id === best.id) || DEFAULT_BLUEPRINT;
  const confidence = Math.min(97, Math.max(72, Math.round(66 + best.score * 4.2)));

  return {
    status: 'matched',
    intentId: best.id,
    confidence,
    matchedKeywords: best.matches,
    blueprint,
    message: `Intent classified as "${blueprint.shortLabel}" (${confidence}% confidence) — reconfiguring interface hierarchy.`,
  };
}

export function getBlueprintById(intentId) {
  return SAMPLE_TASKS.find((t) => t.id === intentId) || DEFAULT_BLUEPRINT;
}
