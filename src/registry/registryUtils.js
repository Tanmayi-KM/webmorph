/**
 * Pure metadata and ordering utilities for the WebMorph Approved Component Registry.
 * Kept free of JSX component imports so it can be unit-tested directly in Node.
 */
export const COMPONENT_REGISTRY = [
  {
    componentId: 'transaction_statistics',
    componentName: 'Transaction Statistics',
    supportedIntent: 'TRANSACTIONS',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 12, region: 'top-kpi-strip' },
    requiredData: ['stats', 'summaryCounts'],
  },
  {
    componentId: 'failed_transactions',
    componentName: 'Failed Transactions Table',
    supportedIntent: 'TRANSACTIONS',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 7, region: 'split-left' },
    requiredData: ['transactions'],
  },
  {
    componentId: 'root_cause_analysis',
    componentName: 'Root Cause Analysis',
    supportedIntent: 'TRANSACTIONS',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 5, region: 'split-right' },
    requiredData: ['rootCauses'],
  },
  {
    componentId: 'resolution_suggestions',
    componentName: 'Resolution Recommendations',
    supportedIntent: 'TRANSACTIONS',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 12, region: 'action-strip' },
    requiredData: ['resolutions'],
  },
  {
    componentId: 'server_monitoring',
    componentName: 'Overall System Health & Server Status',
    supportedIntent: 'SYSTEM_HEALTH',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 12, region: 'top-banner' },
    requiredData: ['overview', 'regions'],
  },
  {
    componentId: 'cpu_usage',
    componentName: 'CPU Usage',
    supportedIntent: 'SYSTEM_HEALTH',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 6, region: 'telemetry-grid' },
    requiredData: ['telemetrySeries'],
  },
  {
    componentId: 'memory_usage',
    componentName: 'Memory Usage',
    supportedIntent: 'SYSTEM_HEALTH',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 6, region: 'telemetry-grid' },
    requiredData: ['memoryBreakdown'],
  },
  {
    componentId: 'network_status',
    componentName: 'Network Utilization',
    supportedIntent: 'SYSTEM_HEALTH',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 12, region: 'network-band' },
    requiredData: ['telemetrySeries', 'overview'],
  },
  {
    componentId: 'active_alerts',
    componentName: 'Active Alerts',
    supportedIntent: 'SYSTEM_HEALTH',
    priority: 'P2',
    visibility: true,
    layoutConfig: { span: 6, region: 'bottom-watchlist' },
    requiredData: ['activeAlerts'],
  },
  {
    componentId: 'performance_summary',
    componentName: 'Performance Overview',
    supportedIntent: 'PERFORMANCE_REPORT',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 12, region: 'executive-lead' },
    requiredData: ['summaryText', 'period'],
  },
  {
    componentId: 'important_metrics',
    componentName: 'Key Performance Indicators',
    supportedIntent: 'PERFORMANCE_REPORT',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 12, region: 'kpi-strip' },
    requiredData: ['kpis'],
  },
  {
    componentId: 'performance_charts',
    componentName: 'Trend Analysis & Charts',
    supportedIntent: 'PERFORMANCE_REPORT',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 12, region: 'visual-studio' },
    requiredData: ['monthlyTrend', 'domainBreakdown'],
  },
  {
    componentId: 'report_generation',
    componentName: 'CSV & PDF Report Generation',
    supportedIntent: 'PERFORMANCE_REPORT',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 12, region: 'export-dock' },
    requiredData: ['kpis', 'domainBreakdown'],
  },
  {
    componentId: 'critical_alerts',
    componentName: 'Critical Alerts',
    supportedIntent: 'URGENT_ISSUES',
    priority: 'P0',
    visibility: true,
    layoutConfig: { span: 12, region: 'war-room-banner' },
    requiredData: ['criticalAlerts'],
  },
  {
    componentId: 'incident_timeline',
    componentName: 'Incident Timeline',
    supportedIntent: 'URGENT_ISSUES',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 12, region: 'chronological-band' },
    requiredData: ['incidentTimeline'],
  },
  {
    componentId: 'recommended_actions',
    componentName: 'Recommended Actions',
    supportedIntent: 'URGENT_ISSUES',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 12, region: 'runbook' },
    requiredData: ['recommendedActions'],
  },
  {
    componentId: 'activity_stream',
    componentName: 'Recent Activity Timeline',
    supportedIntent: 'ACTIVITY_ANALYSIS',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 7, region: 'stream-main' },
    requiredData: ['feed'],
  },
  {
    componentId: 'behavioral_anomalies',
    componentName: 'Unusual Behaviour & Anomalies',
    supportedIntent: 'ACTIVITY_ANALYSIS',
    priority: 'P1',
    visibility: true,
    layoutConfig: { span: 12, region: 'anomaly-radar' },
    requiredData: ['anomalies'],
  },
];

export function getPinnableComponents() {
  return COMPONENT_REGISTRY.filter((c) => c.priority !== 'Hidden');
}

export function getRegistryMetadataById(componentId) {
  return COMPONENT_REGISTRY.find((c) => c.componentId === componentId) || null;
}

export function orderDashboardSections(sections, componentConfig = [], pinnedComponents = []) {
  const pinnedSet = new Set(Array.isArray(pinnedComponents) ? pinnedComponents : []);
  const configMap = new Map(
    (Array.isArray(componentConfig) ? componentConfig : []).map((c) => [c.id, c])
  );

  return sections
    .map((sec, idx) => {
      const cfg = configMap.get(sec.id);
      const isPinned = pinnedSet.has(sec.id) || Boolean(cfg?.tier?.includes('Pinned'));
      const visible = isPinned ? true : cfg ? cfg.visible !== false : true;
      const baseOrder = cfg && typeof cfg.order === 'number' ? cfg.order : 10 + idx;
      const effectiveOrder = isPinned ? -100 + idx : baseOrder;

      return {
        ...sec,
        visible,
        isPinned,
        priority: isPinned ? 'P0' : cfg?.priority || 'P1',
        tier: isPinned ? 'P0 — Pinned by User' : cfg?.tier || 'P1',
        effectiveOrder,
      };
    })
    .filter((sec) => sec.visible)
    .sort((a, b) => a.effectiveOrder - b.effectiveOrder);
}

export function resolveBlueprintWithRegistry(blueprint, pinnedComponents = []) {
  const pinnedSet = new Set(Array.isArray(pinnedComponents) ? pinnedComponents : []);
  const rawPriorities = blueprint?.components || blueprint?.priorities || [];

  return rawPriorities.map((item, idx) => {
    const compId = item.id || item.componentId;
    const reg = compId ? getRegistryMetadataById(compId) : null;
    const isPinned = compId ? pinnedSet.has(compId) : false;
    return {
      componentId: compId || `slot-${idx}`,
      componentName: item.title || item.component || reg?.componentName || 'Module',
      supportedIntent: reg?.supportedIntent || blueprint?.intent || 'OVERVIEW',
      priority: isPinned ? 'P0' : item.priority || reg?.priority || 'P2',
      tier: isPinned ? 'P0 — Pinned by User' : item.tier || 'P2',
      visibility: item.visible !== false && item.tier !== 'Hidden',
      layoutConfig: reg?.layoutConfig || { span: 12, region: 'adaptive-slot' },
      requiredData: reg?.requiredData || [],
      reason: item.reason || '',
      order: isPinned ? -1 : item.order ?? idx,
    };
  });
}
