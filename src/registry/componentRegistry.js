import DefaultOverviewDashboard from '../components/dashboards/DefaultOverviewDashboard';
import FailedTransactionsDashboard from '../components/dashboards/FailedTransactionsDashboard';
import SystemHealthDashboard from '../components/dashboards/SystemHealthDashboard';
import PerformanceReportDashboard from '../components/dashboards/PerformanceReportDashboard';
import UrgentIssuesDashboard from '../components/dashboards/UrgentIssuesDashboard';
import RecentActivitiesDashboard from '../components/dashboards/RecentActivitiesDashboard';

/**
 * Approved Component Registry for the WebMorph Adaptive Engine.
 * Only components registered here can be rendered from backend JSON blueprints.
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

const APPROVED_VIEW_RENDERERS = {
  failed_transactions: FailedTransactionsDashboard,
  system_health: SystemHealthDashboard,
  performance_report: PerformanceReportDashboard,
  urgent_issues: UrgentIssuesDashboard,
  recent_activities: RecentActivitiesDashboard,
  overview: DefaultOverviewDashboard,
};

export function resolveApprovedDashboard(blueprintId) {
  return APPROVED_VIEW_RENDERERS[blueprintId] || DefaultOverviewDashboard;
}

export function getPinnableComponents() {
  return COMPONENT_REGISTRY.filter((c) => c.priority !== 'Hidden');
}
