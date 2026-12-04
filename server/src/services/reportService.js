import PDFDocument from 'pdfkit';
import { normalizeIntentKey, getDashboardConfig } from './dashboardConfigService.js';
import {
  getTransactionsDashboardData,
  getSystemHealthDashboardData,
  getPerformanceDashboardData,
  getUrgentIssuesDashboardData,
  getRecentActivitiesDashboardData,
} from './dashboardDataService.js';

function csvEscape(val) {
  const str = String(val ?? '');
  if (str.includes('"') || str.includes(',') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildReportPayload(rawIntent = 'PERFORMANCE_REPORT', options = {}) {
  const canonicalIntent = normalizeIntentKey(rawIntent);
  const config = getDashboardConfig(canonicalIntent);
  const generatedAt = new Date().toISOString();

  const includeSummary = options.summary !== false;
  const includeKpis = options.kpis !== false;
  const includeDomains = options.domains !== false;

  let summary = '';
  let stats = [];
  let observations = [];
  let domainRows = [];
  let chartBars = [];

  if (canonicalIntent === 'TRANSACTIONS') {
    const data = getTransactionsDashboardData();
    summary =
      'Today recorded 142 failed transactions (3.82% failure rate) out of 3,718 total transactions, primarily driven by upstream 502 timeouts on Stripe-EU-02.';
    stats = data.stats.map((s) => ({ metric: s.label, value: s.value, note: s.delta }));
    observations = data.rootCauses.map((r) => `${r.cause}: ${r.count} txns (${r.share}% share)`);
    chartBars = data.rootCauses.map((r) => ({ label: r.cause, value: r.share, unit: '%' }));
  } else if (canonicalIntent === 'SYSTEM_HEALTH') {
    const data = getSystemHealthDashboardData();
    summary = `Cluster SLA stands at ${data.overview.sla} across ${data.overview.activeNodes} active nodes with ${data.overview.avgCpu}% average CPU and ${data.overview.p95Latency} p95 latency.`;
    stats = [
      { metric: 'Global SLA', value: data.overview.sla, note: 'All regions operational' },
      { metric: 'Average CPU', value: `${data.overview.avgCpu}%`, note: 'EU-WEST-2 elevated at 78%' },
      { metric: 'Average Memory', value: `${data.overview.avgMem}%`, note: '1.2% swap usage' },
      { metric: 'p95 Latency', value: data.overview.p95Latency, note: `Packet loss ${data.overview.packetLoss}` },
    ];
    observations = data.activeAlerts.map((a) => `[${a.severity}] ${a.service}: ${a.message}`);
    chartBars = data.regions.map((r) => ({ label: `${r.name} CPU`, value: r.cpu, unit: '%' }));
  } else if (canonicalIntent === 'URGENT_ISSUES') {
    const data = getUrgentIssuesDashboardData();
    summary = `${data.criticalAlerts.length} critical P0/P1 incidents and ${data.highPriorityIssues.length} high-priority issues require immediate mitigation.`;
    stats = [
      { metric: 'Critical Alerts', value: String(data.criticalAlerts.length), note: 'P0/P1 SLA timers active' },
      { metric: 'High-Priority Issues', value: String(data.highPriorityIssues.length), note: '34+ enterprise merchants impacted' },
      { metric: 'System Warnings', value: String(data.systemWarnings.length), note: 'Secondary watchlist' },
    ];
    observations = data.recommendedActions.map((a) => `[${a.urgency}] ${a.step}`);
    chartBars = [
      { label: 'Critical Alerts', value: data.criticalAlerts.length * 25, unit: ' severity index' },
      { label: 'High-Priority Queue', value: data.highPriorityIssues.length * 20, unit: ' impact index' },
      { label: 'System Warnings', value: data.systemWarnings.length * 15, unit: ' watch index' },
    ];
  } else if (canonicalIntent === 'ACTIVITY_ANALYSIS') {
    const data = getRecentActivitiesDashboardData();
    summary = `Analyzed ${data.feed.length} recent high-signal events across Deployments, Auth, API, and Admin categories.`;
    stats = data.topActors.map((a) => ({ metric: `Actor: ${a.name}`, value: `${a.events} events`, note: a.role }));
    observations = data.anomalies.map((an) => `[${an.severity}] ${an.title}: ${an.detail}`);
    chartBars = data.topActors.map((a) => ({ label: a.name, value: Math.min(100, a.share * 2), unit: '% share' }));
  } else {
    const data = getPerformanceDashboardData();
    summary = data.summaryText;
    stats = data.kpis.map((k) => ({ metric: k.label, value: k.value, note: k.delta }));
    observations = data.observations;
    domainRows = data.domainBreakdown;
    chartBars = data.domainBreakdown.map((d) => ({ label: d.domain, value: d.score, unit: '%' }));
  }

  return {
    reportTitle: `WebMorph Operational Report — ${config.shortLabel}`,
    selectedIntent: canonicalIntent,
    layoutName: config.layoutName,
    generationDate: generatedAt,
    isDemoData: true,
    disclaimer: 'DEMO DATA ONLY — Simulated statistics for demonstration purposes.',
    summary: includeSummary ? summary : '',
    statistics: includeKpis ? stats : [],
    domainBreakdown: includeDomains ? domainRows : [],
    chartBars: includeDomains ? chartBars : [],
    observations,
  };
}

export function formatReportAsCsv(report) {
  const lines = [];
  lines.push('Section,Field,Value,Notes');
  lines.push(['Metadata', 'Report Title', report.reportTitle, report.disclaimer].map(csvEscape).join(','));
  lines.push(['Metadata', 'Selected User Intent', report.selectedIntent, report.layoutName].map(csvEscape).join(','));
  lines.push(['Metadata', 'Generation Date', report.generationDate, 'UTC ISO-8601'].map(csvEscape).join(','));

  if (report.summary) {
    lines.push(['Summary', 'Executive Summary', report.summary, ''].map(csvEscape).join(','));
  }

  for (const row of report.statistics) {
    lines.push(['Statistics', row.metric, row.value, row.note].map(csvEscape).join(','));
  }

  for (const dom of report.domainBreakdown) {
    lines.push(['Domain Score', dom.domain, `${dom.score}%`, `Target ${dom.target}%`].map(csvEscape).join(','));
  }

  report.observations.forEach((obs, idx) => {
    lines.push(['Observation', `Observation ${idx + 1}`, obs, ''].map(csvEscape).join(','));
  });

  return lines.join('\n');
}

export function formatReportAsMarkdown(report) {
  const out = [
    `# ${report.reportTitle}`,
    `> ${report.disclaimer}`,
    '',
    `- **Selected User Intent**: \`${report.selectedIntent}\``,
    `- **Layout Blueprint**: ${report.layoutName}`,
    `- **Generation Date**: ${report.generationDate}`,
    '',
  ];

  if (report.summary) {
    out.push('## Summary', report.summary, '');
  }

  if (report.statistics.length > 0) {
    out.push(
      '## Relevant Dashboard Statistics',
      ...report.statistics.map((s) => `- **${s.metric}**: ${s.value} (${s.note})`),
      ''
    );
  }

  if (report.domainBreakdown.length > 0) {
    out.push(
      '## Domain Breakdown',
      ...report.domainBreakdown.map((d) => `- **${d.domain}**: ${d.score}% (Target ${d.target}%)`),
      ''
    );
  }

  if (report.observations.length > 0) {
    out.push(
      '## Important Observations',
      ...report.observations.map((o, i) => `${i + 1}. ${o}`),
      ''
    );
  }

  return out.join('\n');
}

export function formatReportAsPdfBuffer(report) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 48, size: 'A4' });
    const chunks = [];

    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', (err) => reject(err));

    // Header
    doc
      .fontSize(20)
      .fillColor('#0ea5e9')
      .text('WebMorph Operational Intelligence Report', { align: 'left' });
    doc.moveDown(0.3);
    doc.fontSize(13).fillColor('#0f172a').text(report.reportTitle);
    doc.moveDown(0.2);
    doc
      .fontSize(9)
      .fillColor('#64748b')
      .text(report.disclaimer);
    doc.moveDown(0.8);

    // Metadata box
    doc
      .fontSize(10)
      .fillColor('#1e293b')
      .text(`Selected Intent: ${report.selectedIntent}`)
      .text(`Layout Blueprint: ${report.layoutName}`)
      .text(`Generated Date: ${report.generationDate}`);
    doc.moveDown(1);

    if (report.summary) {
      doc.fontSize(13).fillColor('#0284c7').text('Executive Summary');
      doc.moveDown(0.3);
      doc.fontSize(10.5).fillColor('#1e293b').text(report.summary, { lineGap: 3 });
      doc.moveDown(1);
    }

    if (report.statistics.length > 0) {
      doc.fontSize(13).fillColor('#0284c7').text('Key Metrics & Dashboard Statistics');
      doc.moveDown(0.4);
      report.statistics.forEach((stat) => {
        doc
          .fontSize(10.5)
          .fillColor('#0f172a')
          .text(`• ${stat.metric}: `, { continued: true })
          .fillColor('#0369a1')
          .text(`${stat.value}`, { continued: true })
          .fillColor('#475569')
          .text(`  (${stat.note})`);
      });
      doc.moveDown(1);
    }

    if (report.domainBreakdown.length > 0) {
      doc.fontSize(13).fillColor('#0284c7').text('Domain Performance vs Targets');
      doc.moveDown(0.4);
      report.domainBreakdown.forEach((dom) => {
        doc
          .fontSize(10.5)
          .fillColor('#1e293b')
          .text(`• ${dom.domain}: ${dom.score}% actual (Target: ${dom.target}%)`);
      });
      doc.moveDown(1);
    }

    if (Array.isArray(report.chartBars) && report.chartBars.length > 0) {
      doc.fontSize(13).fillColor('#0284c7').text('Visual Telemetry Breakdown');
      doc.moveDown(0.4);
      const maxBarWidth = 260;
      const barStartX = 210;
      report.chartBars.slice(0, 6).forEach((bar) => {
        const y = doc.y;
        const pct = Math.max(4, Math.min(100, Number(bar.value) || 0));
        doc.fontSize(9.5).fillColor('#1e293b').text(bar.label, 48, y, { width: 154 });
        doc.rect(barStartX, y + 2, maxBarWidth, 10).fill('#e2e8f0');
        doc.rect(barStartX, y + 2, (maxBarWidth * pct) / 100, 10).fill('#0ea5e9');
        doc.fontSize(9.5).fillColor('#0f172a').text(`${bar.value}${bar.unit || ''}`, barStartX + maxBarWidth + 8, y);
        doc.moveDown(0.55);
      });
      doc.moveDown(0.8);
    }

    if (report.observations.length > 0) {
      doc.fontSize(13).fillColor('#0284c7').text('Important Observations');
      doc.moveDown(0.4);
      report.observations.forEach((obs, idx) => {
        doc
          .fontSize(10.5)
          .fillColor('#1e293b')
          .text(`${idx + 1}. ${obs}`, { lineGap: 2 });
      });
    }

    doc.end();
  });
}
