export const PROBLEM_FACTORS = [
  {
    id: 'task',
    title: 'Task',
    metric: 'Primary Driver',
    description:
      'Debugging a payment failure requires stack traces and error clusters, whereas generating a report demands KPI summaries and export controls.',
  },
  {
    id: 'device',
    title: 'Device',
    metric: 'Input & Form Factor',
    description:
      'A desktop operator uses multi-pane tables and keyboard shortcuts, while a mobile responder needs single-tap triage cards.',
  },
  {
    id: 'space',
    title: 'Available Screen Space',
    metric: 'Viewport Budget',
    description:
      'Simply wrapping columns onto smaller screens buries urgent controls below the fold instead of re-prioritizing what fits first.',
  },
  {
    id: 'history',
    title: 'Interaction History',
    metric: 'Behavioral Context',
    description:
      'If a user repeatedly inspects gateway timeouts or downloads weekly CSVs, the interface should surface those tools proactively.',
  },
  {
    id: 'urgency',
    title: 'Urgency',
    metric: 'Time Sensitivity',
    description:
      'During a P0 outage, exploratory analytics create cognitive noise—critical alerts and runbook actions must dominate the viewport.',
  },
  {
    id: 'workflow',
    title: 'User Workflow',
    metric: 'Task Sequencing',
    description:
      'Multi-step tasks benefit from guided progression (Detect -> Diagnose -> Resolve) rather than disconnected static widgets.',
  },
  {
    id: 'accessibility',
    title: 'Accessibility Requirements',
    metric: 'Inclusive Ergonomics',
    description:
      'Information density, contrast, focus order, and scannable labels should adapt to reduce cognitive fatigue and improve clarity.',
  },
];

export const CHALLENGE_DIMENSIONS = [
  {
    id: 'hierarchy',
    title: 'Information Hierarchy',
    staticBehavior: 'Fixed visual weight; secondary KPIs take the same space as critical alerts.',
    morphBehavior: 'Promotes task-critical metrics to P1 top slots and demotes unrelated widgets.',
    exampleBefore: 'Generic KPI cards always pinned above active logs',
    exampleAfter: 'Critical gateway failure rate & affected revenue promoted to top hero strip',
  },
  {
    id: 'arrangement',
    title: 'Component Arrangement',
    staticBehavior: 'Rigid 3-column grid regardless of whether user is triaging or reading.',
    morphBehavior: 'Switches between Split-Pane Forensics, 12-Col Telemetry Grid, or Single-Column Report Canvas.',
    exampleBefore: 'Fixed 3-column card grid on every route',
    exampleAfter: 'Master-detail table + bound root-cause inspector side-by-side',
  },
  {
    id: 'navigation',
    title: 'Navigation',
    staticBehavior: 'Global mega-menu listing every feature in the entire platform.',
    morphBehavior: 'Generates context-aware sub-navigation tailored strictly to the active objective.',
    exampleBefore: '14 global links across Finance, Ops, HR, Settings',
    exampleAfter: '4 focused tabs: Forensics | Root Cause | Events | Retry Queue',
  },
  {
    id: 'sequence',
    title: 'Interaction Sequence',
    staticBehavior: 'User must hunt across 4 pages to move from detection to action.',
    morphBehavior: 'Aligns UI left-to-right / top-to-bottom along the natural resolution workflow.',
    exampleBefore: 'View error -> Copy ID -> Open Logs tab -> Open Retry modal',
    exampleAfter: 'Click failed row -> Inline Root Cause -> One-click Retry Action',
  },
  {
    id: 'density',
    title: 'Content Density',
    staticBehavior: 'Uniform padding and chart complexity for every persona.',
    morphBehavior: 'High-density diagnostic tables for engineers; spacious, low-clutter cards for reports.',
    exampleBefore: 'Medium density everywhere',
    exampleAfter: 'Compact forensic telemetry vs. clean executive summary',
  },
  {
    id: 'controls',
    title: 'Controls',
    staticBehavior: 'Static toolbar buttons that stay disabled or unused most of the time.',
    morphBehavior: 'Surfaces intent-bound controls: Retry Batch, Acknowledge Alert, or Export Report.',
    exampleBefore: 'Generic "Refresh" and "Settings" buttons only',
    exampleAfter: 'Dynamic "Switch Failover Gateway" & "Download CSV/JSON" controls',
  },
];

export const CAPABILITIES_DATA = [
  {
    number: '01',
    id: 'intent',
    title: 'Intent Detection',
    description:
      'Parses natural-language objectives or task selections using rule-based weighted keyword classification and confidence scoring.',
  },
  {
    number: '02',
    id: 'generation',
    title: 'Dynamic UI Generation',
    description:
      'Assembles task-specific React view compositions on the fly rather than hiding or squeezing a single static template.',
  },
  {
    number: '03',
    id: 'prioritization',
    title: 'Component Prioritization',
    description:
      'Ranks widgets into P0/P1/P2/Hidden tiers so high-value signals capture immediate visual attention.',
  },
  {
    number: '04',
    id: 'navigation',
    title: 'Task-Specific Navigation',
    description:
      'Rebuilds contextual sub-navigation bars and quick jumps around the active workflow.',
  },
  {
    number: '05',
    id: 'realtime',
    title: 'Real-Time Interface Transformation',
    description:
      'Executes smooth animated layout transitions with live intent state indicators and zero page reloads.',
  },
  {
    number: '06',
    id: 'feedback',
    title: 'User Feedback and Adaptation',
    description:
      'Captures Helpful / Not Helpful signals and dynamically tunes layout density and action placement in real time.',
  },
];

// ============================================================
// DEMO TELEMETRY & SAMPLE DATA (CLEARLY LABELED AS SIMULATED)
// ============================================================

export const FAILED_TRANSACTIONS_DATA = {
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
      time: '16:42:11',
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
      time: '16:38:04',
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
      time: '16:31:49',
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
      time: '16:19:22',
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
      time: '16:07:55',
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
      time: '15:52:10',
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
    { time: '16:28:00', type: 'DEPLOY', text: 'payment-router v4.18.2 rolled out to eu-west-node-04' },
    { time: '16:30:12', type: 'WEBHOOK', text: 'Stripe-EU-02 latency spiked from 140ms to 4,980ms' },
    { time: '16:35:40', type: 'CONFIG', text: 'AP-SOUTH webhook signing key rotated without grace window' },
    { time: '16:40:05', type: 'AUTO', text: 'Circuit breaker flagged Stripe-EU-02 as degraded' },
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

export const SYSTEM_HEALTH_DATA = {
  overview: {
    sla: '99.94%',
    activeNodes: '24 / 24',
    avgCpu: 61,
    avgMem: 68,
    p95Latency: '118 ms',
    packetLoss: '0.02%',
  },
  regions: [
    { name: 'US-EAST-1', status: 'Healthy', cpu: 54, mem: 62, latency: '84ms' },
    { name: 'EU-WEST-2', status: 'Elevated Load', cpu: 78, mem: 74, latency: '146ms' },
    { name: 'AP-SOUTH-1', status: 'Healthy', cpu: 51, mem: 66, latency: '124ms' },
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
      service: 'eu-west-worker-04',
      message: 'CPU sustained above 75% for 8 minutes during batch reconciliation',
      time: '4m ago',
    },
    {
      id: 'ALT-202',
      severity: 'Info',
      service: 'redis-cache-cluster',
      message: 'Auto-eviction rate increased slightly (+4.2%) after traffic burst',
      time: '11m ago',
    },
  ],
  servicesPerf: [
    { service: 'API Gateway Edge', rps: '4,820 req/s', latency: '38 ms', saturation: '42%', state: 'Optimal' },
    { service: 'Auth Token Service', rps: '1,910 req/s', latency: '29 ms', saturation: '36%', state: 'Optimal' },
    { service: 'Payment Router', rps: '1,240 req/s', latency: '164 ms', saturation: '78%', state: 'Watch' },
    { service: 'Analytics Streamer', rps: '3,110 req/s', latency: '72 ms', saturation: '55%', state: 'Optimal' },
  ],
};

export const PERFORMANCE_REPORT_DATA = {
  period: 'Q4 Operational Performance Cycle (Demo Data)',
  summaryText:
    'Platform throughput grew 24.6% quarter-over-quarter while maintaining 99.94% availability. Median API latency improved by 19ms following edge caching upgrades, and automated adaptive workflows reduced mean operator resolution time by 37%.',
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
};

export const URGENT_ISSUES_DATA = {
  criticalAlerts: [
    {
      id: 'INC-701',
      priority: 'P0 CRITICAL',
      title: 'EU Payment Edge Gateway Experiencing 502 Timeouts',
      affected: '1,420 active sessions • EU-WEST-2',
      slaRemaining: '08m 42s to SLA breach',
      owner: 'Payments SRE',
    },
    {
      id: 'INC-702',
      priority: 'P1 HIGH',
      title: 'Primary Read-Replica Replication Lag Exceeded 4.5s',
      affected: 'Analytics & Reporting queries delayed',
      slaRemaining: '21m 15s to SLA breach',
      owner: 'Database Ops',
    },
  ],
  highPriorityIssues: [
    {
      id: 'ISS-412',
      title: 'Webhook Delivery Queue Backlog > 12,000 events',
      severity: 'High',
      blastRadius: '34 Enterprise Merchants',
      eta: '12 mins',
    },
    {
      id: 'ISS-415',
      title: 'TLS Certificate Renewal Warning on Edge Proxy-09',
      severity: 'High',
      blastRadius: 'Staging + Canary Traffic',
      eta: '25 mins',
    },
    {
      id: 'ISS-419',
      title: 'Rate-Limiter Redis Node Memory at 89%',
      severity: 'Elevated',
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
};

export const RECENT_ACTIVITIES_DATA = {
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
      risk: 'Flagged',
    },
    {
      id: 'ACT-902',
      category: 'Admin',
      actor: 'priya.sharma@ops',
      action: 'Updated circuit-breaker threshold from 2.0% to 1.5%',
      time: '7m ago',
      risk: 'Normal',
    },
    {
      id: 'ACT-903',
      category: 'Auth',
      actor: 'svc-analytics-reader',
      action: 'Generated 14 scoped OAuth tokens from new IP subnet 10.42.8.x',
      time: '13m ago',
      risk: 'Unusual',
    },
    {
      id: 'ACT-904',
      category: 'API',
      actor: 'merchant-api-108',
      action: 'Triggered bulk settlement export (4,200 records)',
      time: '19m ago',
      risk: 'Normal',
    },
    {
      id: 'ACT-905',
      category: 'Auth',
      actor: 'arjun.patel@eng',
      action: 'Rotated AP-SOUTH webhook HMAC signing key',
      time: '26m ago',
      risk: 'Flagged',
    },
    {
      id: 'ACT-906',
      category: 'API',
      actor: 'mobile-sdk-ios',
      action: 'Spike in 3DS verification callbacks (+42% over baseline)',
      time: '34m ago',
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
