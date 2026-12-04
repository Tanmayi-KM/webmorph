const DEMO_DISCLAIMER =
  'DEMO DATA ONLY — Simulated sample records for WebMorph demonstration. Not real bank transactions or live server monitoring.';

function buildTimestamp(minutesAgo = 0) {
  return new Date(Date.now() - minutesAgo * 60_000).toISOString();
}

export function getTransactionsDashboardData() {
  return {
    isDemoData: true,
    dataNotice: DEMO_DISCLAIMER,
    generatedAt: new Date().toISOString(),
    summaryCounts: {
      totalTransactions: 3718,
      successfulTransactions: 3576,
      failedTransactions: 142,
      failurePercentage: '3.82%',
    },
    stats: [
      { label: 'Total Transactions', value: '3,718', delta: '+6.2% vs yesterday', tone: 'cyan' },
      { label: 'Successful Txns', value: '3,576', delta: '96.18% cleared', tone: 'emerald' },
      { label: 'Failed Transactions', value: '142', delta: '+18.4% vs avg', tone: 'rose' },
      { label: 'Failure Percentage', value: '3.82%', delta: 'Threshold 1.50%', tone: 'orange' },
    ],
    hourlyChart: [
      { hour: '08:00', failed: 8, recovered: 7, successful: 520 },
      { hour: '10:00', failed: 14, recovered: 11, successful: 690 },
      { hour: '12:00', failed: 19, recovered: 15, successful: 815 },
      { hour: '14:00', failed: 46, recovered: 21, successful: 740 },
      { hour: '16:00', failed: 38, recovered: 26, successful: 782 },
      { hour: '18:00', failed: 17, recovered: 14, successful: 640 },
    ],
    transactions: [
      {
        id: 'TXN-98421',
        merchant: 'Apex Cloud Retail',
        amount: '$1,240.00',
        gateway: 'Stripe-EU-02',
        code: 'ERR_502_GATEWAY',
        cause: 'Upstream 502 Bad Gateway',
        category: 'Gateway Timeout',
        date: 'Today',
        severity: 'Critical',
        time: '16:42:11',
        timestamp: buildTimestamp(4),
        status: 'Failed',
        trace: 'POST /v2/charges -> tls_handshake OK -> upstream_timeout (5002ms) on eu-west-node-04',
        impact: '64 correlated checkouts blocked in EU-WEST',
      },
      {
        id: 'TXN-98419',
        merchant: 'NovaStream Billing',
        amount: '$489.50',
        gateway: 'Adyen-US-01',
        code: 'ERR_3DS_TIMEOUT',
        cause: '3DS Challenge Expired',
        category: 'Authentication',
        date: 'Today',
        severity: 'High',
        time: '16:38:04',
        timestamp: buildTimestamp(8),
        status: 'Failed',
        trace: 'POST /v2/3ds/verify -> challenge_session_expired after 180s client idle',
        impact: '29 mobile checkout drop-offs',
      },
      {
        id: 'TXN-98414',
        merchant: 'Vertex SaaS Pro',
        amount: '$2,990.00',
        gateway: 'Stripe-EU-02',
        code: 'ERR_502_GATEWAY',
        cause: 'Upstream 502 Bad Gateway',
        category: 'Gateway Timeout',
        date: 'Today',
        severity: 'High',
        time: '16:31:49',
        timestamp: buildTimestamp(14),
        status: 'Retrying',
        trace: 'POST /v2/invoices/pay -> connection reset by peer (Stripe-EU-02 edge)',
        impact: 'Enterprise renewal queued for failover',
      },
      {
        id: 'TXN-98408',
        merchant: 'Orbit Logistics',
        amount: '$760.00',
        gateway: 'Razorpay-AP-01',
        code: 'ERR_TOKEN_EXPIRED',
        cause: 'OAuth Signing Key Stale',
        category: 'Security / Config',
        date: 'Today',
        severity: 'High',
        time: '16:19:22',
        timestamp: buildTimestamp(26),
        status: 'Failed',
        trace: 'HMAC verification mismatch on webhook_key_v4 after key rotation',
        impact: '19 API settlement failures in AP-SOUTH',
      },
      {
        id: 'TXN-98399',
        merchant: 'Kinetix Digital',
        amount: '$315.00',
        gateway: 'Adyen-US-01',
        code: 'ERR_INSUFFICIENT',
        cause: 'Issuer Soft Decline',
        category: 'Card Issuer',
        date: 'Yesterday',
        severity: 'Medium',
        time: '16:07:55',
        timestamp: buildTimestamp(1440),
        status: 'Failed',
        trace: 'ISO-8583 response code 51: insufficient funds / velocity limit',
        impact: 'Single customer card retry scheduled',
      },
      {
        id: 'TXN-98375',
        merchant: 'Helios Commerce',
        amount: '$920.00',
        gateway: 'Adyen-EU-01',
        code: 'OK_200_SETTLED',
        cause: 'Settled Normally',
        category: 'Settlement',
        date: 'Yesterday',
        severity: 'Low',
        time: '15:52:10',
        timestamp: buildTimestamp(1460),
        status: 'Settled',
        trace: 'POST /v2/charges -> 200 OK (114ms)',
        impact: 'Cleared without intervention',
      },
    ],
    successfulTransactions: [
      { id: 'TXN-98425', merchant: 'Lumen Health', amount: '$620.00', gateway: 'Adyen-US-01', latency: '118ms', status: 'Settled', time: '16:44:09' },
      { id: 'TXN-98423', merchant: 'CloudGrid AI', amount: '$1,850.00', gateway: 'Adyen-EU-01', latency: '134ms', status: 'Settled', time: '16:43:15' },
      { id: 'TXN-98420', merchant: 'Pulse Commerce', amount: '$194.00', gateway: 'Stripe-US-01', latency: '96ms', status: 'Settled', time: '16:40:44' },
    ],
    rootCauses: [
      { cause: 'Gateway 502 Timeout', share: 48, count: 68, color: '#f43f5e' },
      { cause: '3DS Auth Timeout', share: 24, count: 34, color: '#f97316' },
      { cause: 'Stale OAuth Token', share: 16, count: 23, color: '#f59e0b' },
      { cause: 'Issuer Soft Decline', share: 12, count: 17, color: '#38bdf8' },
    ],
    relatedEvents: [
      { time: '16:28:00', timestamp: buildTimestamp(18), type: 'DEPLOY', severity: 'Warning', text: 'payment-router v4.18.2 rolled out to eu-west-node-04' },
      { time: '16:30:12', timestamp: buildTimestamp(16), type: 'WEBHOOK', severity: 'Critical', text: 'Stripe-EU-02 latency spiked from 140ms to 4,980ms' },
      { time: '16:35:40', timestamp: buildTimestamp(11), type: 'CONFIG', severity: 'Warning', text: 'AP-SOUTH webhook signing key rotated without grace window' },
      { time: '16:40:05', timestamp: buildTimestamp(6), type: 'AUTO', severity: 'Info', text: 'Circuit breaker flagged Stripe-EU-02 as degraded' },
    ],
    resolutions: [
      {
        id: 'failover',
        title: 'Switch EU Traffic to Failover Gateway (Adyen-EU)',
        impact: 'Resolves ~48% of active 502 errors immediately',
        buttonText: 'Activate Failover',
      },
      {
        id: 'retry',
        title: 'Execute Smart Batch Retry for Soft Declines & 502s',
        impact: 'Queues 91 recoverable transactions ($19,840)',
        buttonText: 'Retry Failed Batch',
      },
      {
        id: 'sync_key',
        title: 'Sync Dual-Key Grace Window on AP-SOUTH Webhook',
        impact: 'Restores 19 token-mismatch settlements',
        buttonText: 'Sync Signing Keys',
      },
    ],
    recentHistory: [
      { id: 'TXN-98425', merchant: 'Lumen Health', amount: '$620.00', status: 'Settled', time: '16:44:09' },
      { id: 'TXN-98423', merchant: 'CloudGrid AI', amount: '$1,850.00', status: 'Settled', time: '16:43:15' },
      { id: 'TXN-98421', merchant: 'Apex Cloud Retail', amount: '$1,240.00', status: 'Failed', time: '16:42:11' },
      { id: 'TXN-98420', merchant: 'Pulse Commerce', amount: '$194.00', status: 'Settled', time: '16:40:44' },
    ],
  };
}

export function getSystemHealthDashboardData() {
  return {
    isDemoData: true,
    dataNotice: DEMO_DISCLAIMER,
    generatedAt: new Date().toISOString(),
    overview: {
      sla: '99.94%',
      activeNodes: '24 / 24',
      avgCpu: 61,
      avgMem: 68,
      p95Latency: '118 ms',
      packetLoss: '0.02%',
    },
    regions: [
      { name: 'US-EAST-1', status: 'Healthy', severity: 'Normal', cpu: 54, mem: 62, latency: '84ms' },
      { name: 'EU-WEST-2', status: 'Elevated Load', severity: 'Warning', cpu: 78, mem: 74, latency: '146ms' },
      { name: 'AP-SOUTH-1', status: 'Healthy', severity: 'Normal', cpu: 51, mem: 66, latency: '124ms' },
    ],
    telemetrySeries: [
      { time: '16:00', cpu: 48, memory: 61, network: 420 },
      { time: '16:10', cpu: 53, memory: 63, network: 495 },
      { time: '16:20', cpu: 64, memory: 65, network: 610 },
      { time: '16:30', cpu: 76, memory: 71, network: 740 },
      { time: '16:40', cpu: 69, memory: 69, network: 685 },
      { time: '16:50', cpu: 61, memory: 68, network: 590 },
    ],
    memoryBreakdown: [
      { label: 'Application Heap', percent: 44, value: '28.2 GB / 64 GB', color: '#22d3ee' },
      { label: 'In-Memory Cache (Redis)', percent: 18, value: '11.5 GB / 64 GB', color: '#3b82f6' },
      { label: 'Kernel & Buffers', percent: 6, value: '3.8 GB / 64 GB', color: '#f97316' },
    ],
    activeAlerts: [
      {
        id: 'ALT-201',
        severity: 'Warning',
        category: 'Compute',
        status: 'Active',
        service: 'eu-west-worker-04',
        message: 'CPU sustained above 75% for 8 minutes during batch reconciliation',
        time: '4m ago',
        timestamp: buildTimestamp(4),
      },
      {
        id: 'ALT-202',
        severity: 'Info',
        category: 'Memory / Cache',
        status: 'Active',
        service: 'redis-cache-cluster',
        message: 'Auto-eviction rate increased slightly (+4.2%) after traffic burst',
        time: '11m ago',
        timestamp: buildTimestamp(11),
      },
    ],
    servicesPerf: [
      { service: 'API Gateway Edge', rps: '4,820 req/s', latency: '38 ms', saturation: '42%', state: 'Optimal' },
      { service: 'Auth Token Service', rps: '1,910 req/s', latency: '29 ms', saturation: '36%', state: 'Optimal' },
      { service: 'Payment Router', rps: '1,240 req/s', latency: '164 ms', saturation: '78%', state: 'Watch' },
      { service: 'Analytics Streamer', rps: '3,110 req/s', latency: '72 ms', saturation: '55%', state: 'Optimal' },
    ],
  };
}

export function getPerformanceDashboardData() {
  return {
    isDemoData: true,
    dataNotice: DEMO_DISCLAIMER,
    generatedAt: new Date().toISOString(),
    period: 'Q4 Operational Performance Cycle (DEMO DATA)',
    summaryText:
      'Platform throughput grew 24.6% quarter-over-quarter while maintaining 99.94% availability. Median API latency improved by 19ms following edge caching upgrades, and adaptive workflows reduced mean operator resolution time by 37%.',
    kpis: [
      { label: 'Total Processed Volume', value: '14.8M req', delta: '+24.6% QoQ', tone: 'cyan' },
      { label: 'SLA Compliance', value: '99.94%', delta: '+0.08% vs target', tone: 'emerald' },
      { label: 'Median API Latency', value: '82 ms', delta: '-19 ms faster', tone: 'blue' },
      { label: 'Cost per 1M Ops', value: '$11.40', delta: '-14.2% efficiency', tone: 'orange' },
    ],
    monthlyTrend: [
      { month: 'Jul', throughput: 1.9, conversion: 94.2, efficiency: 78 },
      { month: 'Aug', throughput: 2.2, conversion: 95.1, efficiency: 81 },
      { month: 'Sep', throughput: 2.5, conversion: 95.8, efficiency: 85 },
      { month: 'Oct', throughput: 2.7, conversion: 96.4, efficiency: 89 },
      { month: 'Nov', throughput: 3.1, conversion: 97.1, efficiency: 92 },
      { month: 'Dec', throughput: 3.4, conversion: 97.6, efficiency: 95 },
    ],
    domainBreakdown: [
      { domain: 'Checkout API', score: 96, target: 92 },
      { domain: 'Auth & SSO', score: 99, target: 95 },
      { domain: 'Data Pipeline', score: 89, target: 88 },
      { domain: 'Webhook Bus', score: 84, target: 90 },
    ],
    historicalComparison: [
      { metric: 'Quarterly Request Volume', previous: '11.88M', current: '14.80M', change: '+24.6%' },
      { metric: 'Median API Latency', previous: '101 ms', current: '82 ms', change: '-18.8%' },
      { metric: 'Operator Triage Speed', previous: '11m 40s', current: '7m 21s', change: '-37.0%' },
    ],
    observations: [
      'Auth & SSO exceeded its 95% target score across all six months (99%).',
      'Webhook Bus scored 84% vs 90% target due to EU-WEST delivery bursts; horizontal scaling recommended.',
      'Edge caching reduced per-million operational compute cost by 14.2% QoQ.',
    ],
  };
}

export function getUrgentIssuesDashboardData() {
  return {
    isDemoData: true,
    dataNotice: DEMO_DISCLAIMER,
    generatedAt: new Date().toISOString(),
    criticalAlerts: [
      {
        id: 'INC-701',
        priority: 'P0 CRITICAL',
        severity: 'Critical',
        category: 'Payment Gateway',
        status: 'Active',
        title: 'EU Payment Edge Gateway Experiencing 502 Timeouts',
        affected: '1,420 active sessions • EU-WEST-2',
        slaRemaining: '08m 42s to SLA breach',
        owner: 'Payments SRE',
        timestamp: buildTimestamp(3),
      },
      {
        id: 'INC-702',
        priority: 'P1 HIGH',
        severity: 'High',
        category: 'Database Replication',
        status: 'Active',
        title: 'Primary Read-Replica Replication Lag Exceeded 4.5s',
        affected: 'Analytics & Reporting queries delayed',
        slaRemaining: '21m 15s to SLA breach',
        owner: 'Database Ops',
        timestamp: buildTimestamp(7),
      },
    ],
    highPriorityIssues: [
      {
        id: 'ISS-412',
        title: 'Webhook Delivery Queue Backlog > 12,000 events',
        severity: 'High',
        category: 'Messaging',
        status: 'Open',
        blastRadius: '34 Enterprise Merchants',
        eta: '12 mins',
      },
      {
        id: 'ISS-415',
        title: 'TLS Certificate Renewal Warning on Edge Proxy-09',
        severity: 'High',
        category: 'Security',
        status: 'Open',
        blastRadius: 'Staging + Canary Traffic',
        eta: '25 mins',
      },
      {
        id: 'ISS-419',
        title: 'Rate-Limiter Redis Node Memory at 89%',
        severity: 'Elevated',
        category: 'Cache',
        status: 'Monitoring',
        blastRadius: 'Public API Tier',
        eta: '40 mins',
      },
    ],
    systemWarnings: [
      'Disk IOPS burst credits at 31% on log-ingestor-03',
      'CDN cache hit ratio dipped from 94% to 86% in AP-SOUTH',
      'Scheduled cron worker-02 missed 1 heartbeat (recovered)',
    ],
    incidentTimeline: [
      { time: '16:28 UTC', stage: 'Trigger', event: 'payment-router v4.18.2 deployed to EU-WEST-2', state: 'Completed' },
      { time: '16:31 UTC', stage: 'Detection', event: 'Automated probe detected 502 spike on Stripe-EU-02 edge', state: 'Flagged' },
      { time: '16:36 UTC', stage: 'Escalation', event: 'P0 incident INC-701 opened & paged Payments SRE', state: 'Active' },
      { time: '16:41 UTC', stage: 'Containment', event: 'Failover routing blueprint prepared in WebMorph War-Room', state: 'In Progress' },
    ],
    recommendedActions: [
      { id: 'act-1', step: 'Shift 100% EU checkout routing to Adyen-EU failover pool', urgency: 'Immediate' },
      { id: 'act-2', step: 'Scale payment-webhook-consumers from 6 to 14 pods', urgency: 'Immediate' },
      { id: 'act-3', step: 'Promote standby DB replica-03 to relieve reporting read lag', urgency: 'Next 10m' },
      { id: 'act-4', step: 'Broadcast incident status update to StatusPage subscribers', urgency: 'Next 15m' },
    ],
    recentIncidents: [
      { id: 'INC-698', title: 'AP-SOUTH Webhook HMAC Rotation Mismatch', resolvedAt: buildTimestamp(42), duration: '9m' },
      { id: 'INC-695', title: 'CDN Edge Cache Invalidator Throttling', resolvedAt: buildTimestamp(135), duration: '14m' },
    ],
  };
}

export function getRecentActivitiesDashboardData() {
  return {
    isDemoData: true,
    dataNotice: DEMO_DISCLAIMER,
    generatedAt: new Date().toISOString(),
    hourlyVelocity: [
      { slot: '12:00', auth: 140, api: 310, admin: 18 },
      { slot: '13:00', auth: 165, api: 390, admin: 24 },
      { slot: '14:00', auth: 210, api: 520, admin: 41 },
      { slot: '15:00', auth: 195, api: 480, admin: 29 },
      { slot: '16:00', auth: 260, api: 610, admin: 52 },
    ],
    feed: [
      {
        id: 'ACT-901',
        category: 'Deployments',
        actor: 'ci-bot@webmorph.dev',
        action: 'Deployed payment-router v4.18.2 to eu-west-node-04',
        time: '2m ago',
        timestamp: buildTimestamp(2),
        risk: 'Flagged',
      },
      {
        id: 'ACT-902',
        category: 'Admin',
        actor: 'priya.sharma@ops',
        action: 'Updated circuit-breaker threshold from 2.0% to 1.5%',
        time: '7m ago',
        timestamp: buildTimestamp(7),
        risk: 'Normal',
      },
      {
        id: 'ACT-903',
        category: 'Auth',
        actor: 'svc-analytics-reader',
        action: 'Generated 14 scoped OAuth tokens from new IP subnet 10.42.8.x',
        time: '13m ago',
        timestamp: buildTimestamp(13),
        risk: 'Unusual',
      },
      {
        id: 'ACT-904',
        category: 'API',
        actor: 'merchant-api-108',
        action: 'Triggered bulk settlement export (4,200 records)',
        time: '19m ago',
        timestamp: buildTimestamp(19),
        risk: 'Normal',
      },
      {
        id: 'ACT-905',
        category: 'Auth',
        actor: 'arjun.patel@eng',
        action: 'Rotated AP-SOUTH webhook HMAC signing key',
        time: '26m ago',
        timestamp: buildTimestamp(26),
        risk: 'Flagged',
      },
      {
        id: 'ACT-906',
        category: 'API',
        actor: 'mobile-sdk-ios',
        action: 'Spike in 3DS verification callbacks (+42% over baseline)',
        time: '34m ago',
        timestamp: buildTimestamp(34),
        risk: 'Normal',
      },
    ],
    topActors: [
      { name: 'merchant-api-108', role: 'Partner Integration', events: 612, share: 38 },
      { name: 'ci-bot@webmorph.dev', role: 'Automation Pipeline', events: 284, share: 18 },
      { name: 'svc-analytics-reader', role: 'Service Account', events: 241, share: 15 },
      { name: 'priya.sharma@ops', role: 'SRE Lead', events: 118, share: 9 },
    ],
    anomalies: [
      {
        title: 'Burst Token Minting Detected',
        detail: 'svc-analytics-reader minted 14 tokens within 90 seconds from a newly provisioned subnet.',
        severity: 'Medium',
      },
      {
        title: 'Config Change Before Latency Spike',
        detail: 'Webhook key rotation at 16:18 closely preceded AP-SOUTH signature mismatch errors.',
        severity: 'High',
      },
    ],
  };
}

export function getDashboardDataByIntent(intentKey) {
  switch (intentKey) {
    case 'TRANSACTIONS':
      return getTransactionsDashboardData();
    case 'SYSTEM_HEALTH':
      return getSystemHealthDashboardData();
    case 'PERFORMANCE_REPORT':
      return getPerformanceDashboardData();
    case 'URGENT_ISSUES':
      return getUrgentIssuesDashboardData();
    case 'ACTIVITY_ANALYSIS':
    case 'RECENT_ACTIVITIES':
      return getRecentActivitiesDashboardData();
    default:
      return {
        isDemoData: true,
        dataNotice: DEMO_DISCLAIMER,
        generatedAt: new Date().toISOString(),
        snapshot: { uptime: '99.94%', failedTransactions: 142, urgentAlerts: 2 },
      };
  }
}
