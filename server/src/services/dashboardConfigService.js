export const INTENT_ALIASES = {
  TRANSACTIONS: 'TRANSACTIONS',
  failed_transactions: 'TRANSACTIONS',
  SYSTEM_HEALTH: 'SYSTEM_HEALTH',
  system_health: 'SYSTEM_HEALTH',
  PERFORMANCE_REPORT: 'PERFORMANCE_REPORT',
  performance_report: 'PERFORMANCE_REPORT',
  URGENT_ISSUES: 'URGENT_ISSUES',
  urgent_issues: 'URGENT_ISSUES',
  ACTIVITY_ANALYSIS: 'ACTIVITY_ANALYSIS',
  RECENT_ACTIVITIES: 'ACTIVITY_ANALYSIS',
  recent_activities: 'ACTIVITY_ANALYSIS',
  activity_analysis: 'ACTIVITY_ANALYSIS',
  OVERVIEW: 'OVERVIEW',
  overview: 'OVERVIEW',
};

const DASHBOARD_CONFIGS = {
  TRANSACTIONS: {
    intent: 'TRANSACTIONS',
    id: 'failed_transactions',
    prompt: "Investigate today's failed transactions.",
    shortLabel: 'Transaction Investigation',
    category: 'Diagnostics & Forensics',
    layoutName: 'Forensic Split-Pane Workspace',
    density: 'High Diagnostic Density',
    urgencyLevel: 'Elevated',
    primaryFocus: 'Failed Transactions, Gateway Error Signatures, Filters & Rapid Retry Controls',
    accentColor: '#f43f5e',
    dataEndpoint: '/api/dashboard/transactions',
    navTabs: [
      { id: 'all', label: 'Transaction Forensics' },
      { id: 'root_cause', label: 'Root Cause Analysis' },
      { id: 'events', label: 'Related Events' },
      { id: 'resolution', label: 'Resolution Queue' },
    ],
    whyThisLayout: [
      'Elevated Failed Transactions Table and Root Cause Analysis side-by-side so clicking a failure immediately reveals its gateway trace.',
      'Pinned Transaction Statistics (Total, Successful, Failed, Failure %) at the top for immediate blast-radius context.',
      'Surfaced date, status, and category filters alongside one-click Resolution Recommendations.',
      'Suppressed unrelated infrastructure telemetry and report export builders to keep cognitive load focused on payment recovery.',
    ],
    components: [
      { id: 'transaction_statistics', title: 'Transaction Statistics', visible: true, order: 1, priority: 'P1', tier: 'P1 — Elevated', reason: 'Immediate total, successful, failed count, and failure %' },
      { id: 'failed_transactions', title: 'Failed Transactions Table', visible: true, order: 2, priority: 'P1', tier: 'P1 — Elevated', reason: 'Filterable investigation table bound to root-cause inspector' },
      { id: 'root_cause_analysis', title: 'Root Cause Analysis', visible: true, order: 3, priority: 'P1', tier: 'P1 — Elevated', reason: 'Stack trace and gateway error distribution' },
      { id: 'resolution_suggestions', title: 'Resolution Recommendations', visible: true, order: 4, priority: 'P1', tier: 'P1 — Actionable', reason: 'Immediate failover and smart batch retry actions' },
      { id: 'related_events', title: 'Related Events', visible: true, order: 5, priority: 'P2', tier: 'P2 — Correlated', reason: 'Deployment & webhook events around failure spike' },
      { id: 'successful_transactions', title: 'Successful Transactions', visible: true, order: 6, priority: 'P2', tier: 'P2 — Baseline', reason: 'Settled throughput comparison for blast-radius context' },
      { id: 'transaction_trends', title: 'Transaction Trends', visible: true, order: 7, priority: 'P2', tier: 'P2 — Visual', reason: 'Hourly failure vs recovery trend chart' },
      { id: 'cpu_memory_telemetry', title: 'CPU / Report Export', visible: false, order: 99, priority: 'Hidden', tier: 'Hidden', reason: 'Suppressed outside infrastructure/reporting context' },
    ],
  },
  SYSTEM_HEALTH: {
    intent: 'SYSTEM_HEALTH',
    id: 'system_health',
    prompt: 'Monitor system health.',
    shortLabel: 'System Health Monitoring',
    category: 'Infrastructure Telemetry',
    layoutName: '12-Column Live Telemetry Grid',
    density: 'Balanced Real-Time Density',
    urgencyLevel: 'Normal Ops',
    primaryFocus: 'Overall System Health, CPU, Memory, Network Utilization & Active Alerts',
    accentColor: '#22d3ee',
    dataEndpoint: '/api/dashboard/system-health',
    navTabs: [
      { id: 'all', label: 'Cluster Overview' },
      { id: 'compute', label: 'CPU & Memory' },
      { id: 'network', label: 'Network & Latency' },
      { id: 'alerts', label: 'Active Alerts' },
    ],
    whyThisLayout: [
      'Positioned Overall System Health & Regional Server Status across the full top width for instant cluster SLA visibility.',
      'Paired CPU Usage and Memory Utilization charts side-by-side to correlate compute pressure with heap consumption.',
      'Included simulated live telemetry stream controls and acknowledgeable Active Alerts without leaving the viewport.',
      'Hid billing transaction logs and executive report builders that distract from live infrastructure operations.',
    ],
    components: [
      { id: 'server_monitoring', title: 'Overall System Health & Server Status', visible: true, order: 1, priority: 'P1', tier: 'P1 — Top Banner', reason: 'Global SLA, node readiness & regional health' },
      { id: 'cpu_usage', title: 'CPU Usage', visible: true, order: 2, priority: 'P1', tier: 'P1 — Live Chart', reason: 'Core compute saturation across nodes' },
      { id: 'memory_usage', title: 'Memory Usage', visible: true, order: 3, priority: 'P1', tier: 'P1 — Live Breakdown', reason: 'Application heap, Redis cache & kernel allocation' },
      { id: 'network_status', title: 'Network Utilization', visible: true, order: 4, priority: 'P1', tier: 'P1 — Real-Time', reason: 'Throughput Mbps, p95 latency & packet loss' },
      { id: 'system_health_charts', title: 'Performance & Resource Trends', visible: true, order: 5, priority: 'P1', tier: 'P1 — Visuals', reason: 'Correlated time-series telemetry charts' },
      { id: 'active_alerts', title: 'Active Alerts', visible: true, order: 6, priority: 'P2', tier: 'P2 — Watchlist', reason: 'Threshold breaches with acknowledge controls' },
      { id: 'report_export', title: 'Report Builder / Payment Logs', visible: false, order: 99, priority: 'Hidden', tier: 'Hidden', reason: 'Deferred outside ops monitoring' },
    ],
  },
  PERFORMANCE_REPORT: {
    intent: 'PERFORMANCE_REPORT',
    id: 'performance_report',
    prompt: 'Generate a performance report.',
    shortLabel: 'Performance Reporting',
    category: 'Executive Analytics & Export',
    layoutName: 'Executive Document & Export Studio',
    density: 'Low-Clutter Presentation Density',
    urgencyLevel: 'Analytical',
    primaryFocus: 'Performance Overview, KPIs, Historical Comparisons & CSV/PDF Export',
    accentColor: '#3b82f6',
    dataEndpoint: '/api/dashboard/performance',
    navTabs: [
      { id: 'all', label: 'Executive Report' },
      { id: 'metrics', label: 'KPI Breakdown' },
      { id: 'visuals', label: 'Trend Analysis' },
      { id: 'export', label: 'CSV & PDF Export' },
    ],
    whyThisLayout: [
      'Switched to a low-clutter Executive Document Canvas leading with a clear Performance Overview and headline KPIs.',
      'Grouped 6-month Trend Analysis, Domain Targets, and Historical Comparisons for board-ready evaluation.',
      'Surfaced dedicated CSV and PDF Report Generation controls directly inside the workspace.',
      'Removed noisy raw stack traces and transient incident banners to prioritize readability.',
    ],
    components: [
      { id: 'performance_summary', title: 'Performance Overview', visible: true, order: 1, priority: 'P1', tier: 'P1 — Executive Lead', reason: 'High-level narrative & QoQ takeaways' },
      { id: 'important_metrics', title: 'Key Performance Indicators', visible: true, order: 2, priority: 'P1', tier: 'P1 — Headline KPIs', reason: 'Board-ready SLA, throughput, latency & efficiency' },
      { id: 'performance_charts', title: 'Trend Analysis & Charts', visible: true, order: 3, priority: 'P1', tier: 'P1 — Comparative', reason: '6-month trend & domain target comparison' },
      { id: 'historical_comparison', title: 'Historical Comparisons', visible: true, order: 4, priority: 'P2', tier: 'P2 — Benchmark', reason: 'Quarter-over-quarter historical delta analysis' },
      { id: 'report_generation', title: 'CSV & PDF Report Generation', visible: true, order: 5, priority: 'P1', tier: 'P1 — Sticky Action', reason: 'Server-generated CSV & PDF downloads' },
      { id: 'raw_stack_traces', title: 'Raw Stack Traces / Alerts', visible: false, order: 99, priority: 'Hidden', tier: 'Hidden', reason: 'Removed to keep executive report uncluttered' },
    ],
  },
  URGENT_ISSUES: {
    intent: 'URGENT_ISSUES',
    id: 'urgent_issues',
    prompt: 'Find urgent issues.',
    shortLabel: 'Urgent Issue Management',
    category: 'Incident Command & Triage',
    layoutName: 'High-Contrast Incident War-Room',
    density: 'Action-First Triage Density',
    urgencyLevel: 'Critical (P0/P1)',
    primaryFocus: 'Critical P0 Alerts, Incident Timeline, Severity Badges & Mitigation Runbook',
    accentColor: '#f97316',
    dataEndpoint: '/api/dashboard/urgent-issues',
    navTabs: [
      { id: 'all', label: 'Command Center' },
      { id: 'critical', label: 'Critical Alerts' },
      { id: 'issues', label: 'Priority & Timeline' },
      { id: 'runbook', label: 'Recommended Actions' },
    ],
    whyThisLayout: [
      'Pinned P0/P1 Critical Alerts in high-contrast full-width banners at the very top with SLA countdown timers.',
      'Elevated Recommended Actions interactive runbook and Incident Timeline for rapid triage and resolution tracking.',
      'Reordered High-Priority Issues by blast radius alongside System Warnings.',
      'Eliminated non-urgent historical charts to minimize response time during active incidents.',
    ],
    components: [
      { id: 'critical_alerts', title: 'Critical Alerts', visible: true, order: 1, priority: 'P0', tier: 'P0 — Full-Width Top', reason: 'Immediate SLA breach visibility & acknowledge/mitigate controls' },
      { id: 'high_priority_issues', title: 'High-Priority Issues', visible: true, order: 2, priority: 'P1', tier: 'P1 — Triage List', reason: 'Sorted by blast radius and mitigation ETA' },
      { id: 'system_warnings', title: 'System Warnings', visible: true, order: 3, priority: 'P2', tier: 'P2 — Secondary', reason: 'Degraded dependencies watchlist' },
      { id: 'incident_timeline', title: 'Incident Timeline', visible: true, order: 4, priority: 'P1', tier: 'P1 — Chronological', reason: 'Timestamped progression and resolution tracking' },
      { id: 'recommended_actions', title: 'Recommended Actions', visible: true, order: 5, priority: 'P1', tier: 'P1 — Actionable', reason: 'Interactive step-by-step incident runbook' },
      { id: 'historical_reports', title: 'Historical Reports / Activity', visible: false, order: 99, priority: 'Hidden', tier: 'Hidden', reason: 'Eliminated to reduce cognitive load during triage' },
    ],
  },
  ACTIVITY_ANALYSIS: {
    intent: 'ACTIVITY_ANALYSIS',
    id: 'recent_activities',
    prompt: 'Analyze recent activities.',
    shortLabel: 'Activity & Anomaly Analysis',
    category: 'Behavioral & Audit Stream',
    layoutName: 'Chronological Stream + Anomaly Radar',
    density: 'Stream-Focused Density',
    urgencyLevel: 'Exploratory',
    primaryFocus: 'Live Audit Timeline, Actor Breakdown & Unusual System Behavior Signals',
    accentColor: '#10b981',
    dataEndpoint: '/api/dashboard/activity',
    navTabs: [
      { id: 'all', label: 'Activity Stream' },
      { id: 'velocity', label: 'Hourly Velocity' },
      { id: 'actors', label: 'Top Actors' },
      { id: 'anomalies', label: 'Unusual Behaviour' },
    ],
    whyThisLayout: [
      'Placed the filterable Recent Activity Stream in the main 7-column lane for scanning auth, API, and deployment events.',
      'Positioned Hourly Activity Velocity and Top Active Actors in the right sidebar to spot sudden traffic spikes.',
      'Highlighted Behavioral Anomaly Signals to surface unusual token minting and risky configuration changes.',
      'Hid payment retry controls and quarterly export widgets outside audit investigation.',
    ],
    components: [
      { id: 'activity_stream', title: 'Recent Activity Timeline', visible: true, order: 1, priority: 'P1', tier: 'P1 — Main Feed', reason: 'Filterable chronological audit log' },
      { id: 'activity_velocity', title: 'Activity Velocity Chart', visible: true, order: 2, priority: 'P1', tier: 'P1 — Temporal', reason: 'Hourly distribution across auth, API & deploys' },
      { id: 'top_actors', title: 'Active Actors & Sessions', visible: true, order: 3, priority: 'P2', tier: 'P2 — Sidebar', reason: 'User & service-account breakdown' },
      { id: 'behavioral_anomalies', title: 'Unusual Behaviour & Anomalies', visible: true, order: 4, priority: 'P1', tier: 'P1 — Highlighted', reason: 'Surfaces anomalous system behavior & burst access' },
      { id: 'payment_retries', title: 'Payment Retries / Report Export', visible: false, order: 99, priority: 'Hidden', tier: 'Hidden', reason: 'Outside audit scope' },
    ],
  },
  OVERVIEW: {
    intent: 'OVERVIEW',
    id: 'overview',
    prompt: 'Default Platform Overview',
    shortLabel: 'Default Overview',
    category: 'Static Baseline Layout',
    layoutName: 'Standard Neutral Multi-Purpose Grid',
    density: 'Neutral Baseline',
    urgencyLevel: 'Standby',
    primaryFocus: 'Awaiting user objective to morph information hierarchy and controls',
    accentColor: '#38bdf8',
    dataEndpoint: null,
    navTabs: [
      { id: 'all', label: 'Platform Overview' },
      { id: 'modules', label: 'Available Modules' },
    ],
    whyThisLayout: [
      'Baseline neutral overview keeps all operational domains at equal weight until an objective is entered.',
      'Enter any natural-language task or pick a prompt to trigger dynamic prioritization and structural restructuring.',
    ],
    components: [
      { id: 'intent_prompt_bar', title: 'Intent Prompt Bar', visible: true, order: 1, priority: 'P1', tier: 'P1 — Primary', reason: 'Captures natural-language user objective' },
      { id: 'balanced_summary_tiles', title: 'Balanced Summary Tiles', visible: true, order: 2, priority: 'P2', tier: 'P2 — Neutral', reason: 'Equal-weight baseline platform tiles' },
    ],
  },
};

export function normalizeIntentKey(intent) {
  if (!intent || typeof intent !== 'string') return 'OVERVIEW';
  const trimmed = intent.trim();
  return INTENT_ALIASES[trimmed] || INTENT_ALIASES[trimmed.toUpperCase()] || 'OVERVIEW';
}

export function getDashboardConfig(intentKey, preferences = null) {
  const canonical = normalizeIntentKey(intentKey);
  const base = DASHBOARD_CONFIGS[canonical] || DASHBOARD_CONFIGS.OVERVIEW;

  const pinnedSet = new Set(Array.isArray(preferences?.pinnedComponents) ? preferences.pinnedComponents : []);
  const clonedComponents = base.components.map((c) => {
    const copy = { ...c };
    if (pinnedSet.has(copy.id)) {
      copy.visible = true;
      copy.order = -1;
      copy.priority = 'P0';
      copy.tier = 'P0 — Pinned by User';
    }
    return copy;
  });

  if (preferences?.displaySettings?.actionFirst) {
    const actionIds = new Set([
      'resolution_suggestions',
      'active_alerts',
      'report_generation',
      'recommended_actions',
      'behavioral_anomalies',
    ]);
    clonedComponents.forEach((c) => {
      if (actionIds.has(c.id)) {
        c.order = Math.min(c.order, 0);
        c.priority = 'P0';
        c.tier = 'P0 — User-Adapted Action First';
      }
    });
  }

  clonedComponents.sort((a, b) => a.order - b.order);

  return {
    ...base,
    components: clonedComponents,
    priorities: clonedComponents.map((c) => ({
      id: c.id,
      component: c.title,
      tier: c.tier,
      reason: c.reason,
      visible: c.visible,
      order: c.order,
    })),
  };
}
