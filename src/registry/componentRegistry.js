import DefaultOverviewDashboard from '../components/dashboards/DefaultOverviewDashboard';
import FailedTransactionsDashboard from '../components/dashboards/FailedTransactionsDashboard';
import SystemHealthDashboard from '../components/dashboards/SystemHealthDashboard';
import PerformanceReportDashboard from '../components/dashboards/PerformanceReportDashboard';
import UrgentIssuesDashboard from '../components/dashboards/UrgentIssuesDashboard';
import RecentActivitiesDashboard from '../components/dashboards/RecentActivitiesDashboard';
import {
  COMPONENT_REGISTRY,
  getPinnableComponents,
  getRegistryMetadataById,
  orderDashboardSections,
  resolveBlueprintWithRegistry,
} from './registryUtils';

export {
  COMPONENT_REGISTRY,
  getPinnableComponents,
  getRegistryMetadataById,
  orderDashboardSections,
  resolveBlueprintWithRegistry,
};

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
