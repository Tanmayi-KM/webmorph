import React, { useState } from 'react';
import {
  FileText,
  Download,
  TrendingUp,
  BarChart3,
  CheckCircle2,
  SlidersHorizontal,
  History,
  Pin,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { PERFORMANCE_REPORT_DATA } from '../../data/demoData';
import { orderDashboardSections } from '../../registry/componentRegistry';
import { downloadReportFromBackend } from '../../services/api';

const REPORT_TYPES = [
  { id: 'PERFORMANCE_REPORT', label: 'Performance Report (Executive KPIs)' },
  { id: 'TRANSACTIONS', label: 'Transaction Investigation Report' },
  { id: 'SYSTEM_HEALTH', label: 'System Health Telemetry Report' },
  { id: 'URGENT_ISSUES', label: 'Urgent Incident & SLA Report' },
  { id: 'ACTIVITY_ANALYSIS', label: 'Activity & Anomaly Audit Report' },
];

export default function PerformanceReportDashboard({
  activeTab,
  actionFirst,
  data,
  componentConfig,
  pinnedComponents,
}) {
  const source = data || PERFORMANCE_REPORT_DATA;
  const [reportIntent, setReportIntent] = useState('PERFORMANCE_REPORT');
  const [format, setFormat] = useState('csv');
  const [sections, setSections] = useState({
    summary: true,
    kpis: true,
    domains: true,
  });
  const [chartMetric, setChartMetric] = useState('throughput');
  const [downloadedMsg, setDownloadedMsg] = useState('');
  const [downloading, setDownloading] = useState(false);

  const toggleSection = (key) => {
    setSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleDownloadReport = async (overrideFormat = null) => {
    const targetFormat = overrideFormat || format;
    setDownloading(true);
    setDownloadedMsg('');
    try {
      const filename = await downloadReportFromBackend({
        intent: reportIntent,
        format: targetFormat,
        summary: sections.summary,
        kpis: sections.kpis,
        domains: sections.domains,
      });
      setDownloadedMsg(`Downloaded ${filename} (via Backend API)`);
    } catch {
      const timestamp = new Date().toISOString().slice(0, 10);
      const csvRows = ['Section,Metric,Value,Delta'];
      if (sections.kpis) {
        source.kpis.forEach((k) => {
          csvRows.push(`KPI,"${k.label}","${k.value}","${k.delta}"`);
        });
      }
      const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `webmorph-${reportIntent.toLowerCase()}-${timestamp}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setDownloadedMsg(`Downloaded webmorph-${reportIntent.toLowerCase()}-${timestamp}.csv`);
    } finally {
      setDownloading(false);
    }
  };

  const reportBuilderCard = (isPinned) => (
    <div
      className="cyber-card-static"
      style={{
        padding: 22,
        borderColor: 'rgba(59, 130, 246, 0.36)',
        background: 'var(--bg-export)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <SlidersHorizontal size={18} className="text-cyan" />
          <h4 style={{ fontSize: '1.08rem' }}>Report Generation & Download</h4>
          {isPinned && (
            <span className="badge badge-orange">
              <Pin size={11} />
              PINNED P0
            </span>
          )}
        </div>
        <span className="badge badge-blue">BACKEND EXPORT STUDIO</span>
      </div>

      <div className="grid-12" style={{ alignItems: 'center' }}>
        <div className="col-span-4" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div>
            <label
              htmlFor="report-domain-select"
              className="mono"
              style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 5 }}
            >
              REPORT TYPE
            </label>
            <select
              id="report-domain-select"
              value={reportIntent}
              onChange={(e) => setReportIntent(e.target.value)}
              className="cyber-input"
              style={{ padding: '9px 12px', fontSize: '0.88rem' }}
            >
              {REPORT_TYPES.map((rt) => (
                <option key={rt.id} value={rt.id}>
                  {rt.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="report-format-select"
              className="mono"
              style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 5 }}
            >
              OUTPUT FORMAT
            </label>
            <select
              id="report-format-select"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="cyber-input"
              style={{ padding: '9px 12px', fontSize: '0.88rem' }}
            >
              <option value="csv">CSV Spreadsheet (.csv)</option>
              <option value="pdf">Executive PDF Document (.pdf)</option>
              <option value="json">Structured JSON (.json)</option>
              <option value="md">Markdown Executive Brief (.md)</option>
            </select>
          </div>
        </div>

        <div className="col-span-5">
          <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginBottom: 8 }}>
            INCLUDE SECTIONS
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {[
              { key: 'summary', label: 'Executive Summary' },
              { key: 'kpis', label: 'Important Metrics' },
              { key: 'domains', label: 'Charts & Domain Scores' },
            ].map((item) => (
              <label
                key={item.key}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', cursor: 'pointer' }}
              >
                <input
                  type="checkbox"
                  checked={sections[item.key]}
                  onChange={() => toggleSection(item.key)}
                  style={{ accentColor: '#22d3ee' }}
                />
                {item.label}
              </label>
            ))}
          </div>
        </div>

        <div className="col-span-3" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => handleDownloadReport('csv')}
              disabled={downloading}
              style={{ flex: 1 }}
            >
              <Download size={14} />
              CSV
            </button>
            <button
              type="button"
              className="btn btn-orange btn-sm"
              onClick={() => handleDownloadReport('pdf')}
              disabled={downloading}
              style={{ flex: 1 }}
            >
              <Download size={14} />
              PDF
            </button>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => handleDownloadReport()}
            disabled={downloading}
          >
            <Download size={14} />
            {downloading ? 'Generating...' : `Download Report (${format.toUpperCase()})`}
          </button>
          {downloadedMsg && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.75rem', color: '#34d399' }}>
              <CheckCircle2 size={13} />
              <span>{downloadedMsg}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const summaryCard = (isPinned) => (
    <div className="cyber-card-static" style={{ padding: 24 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <FileText size={19} className="text-cyan" />
          <h4 style={{ fontSize: '1.15rem' }}>Performance Overview</h4>
          {isPinned && (
            <span className="badge badge-orange">
              <Pin size={11} />
              PINNED P0
            </span>
          )}
        </div>
        <span className="badge badge-cyan">{source.period}</span>
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.7 }}>
        {source.summaryText}
      </p>
    </div>
  );

  const kpisCard = (isPinned) => (
    <div>
      {isPinned && (
        <div style={{ marginBottom: 8 }}>
          <span className="badge badge-orange">
            <Pin size={11} />
            PINNED P0 — KEY PERFORMANCE INDICATORS
          </span>
        </div>
      )}
      <div className="grid-4">
        {source.kpis.map((kpi) => (
          <div key={kpi.label} className="cyber-card-static" style={{ padding: 18 }}>
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 6 }}>
              {kpi.label.toUpperCase()}
            </div>
            <div
              style={{
                fontSize: '1.6rem',
                fontWeight: 700,
                fontFamily: 'var(--font-display)',
                color: 'var(--text-strong)',
              }}
            >
              {kpi.value}
            </div>
            <div className="mono" style={{ fontSize: '0.76rem', color: '#34d399', marginTop: 4 }}>
              {kpi.delta}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const chartsCard = (isPinned) => (
    <div className="grid-12">
      <div className="col-span-7 cyber-card-static" style={{ padding: 20 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            marginBottom: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <TrendingUp size={18} className="text-cyan" />
            <h4 style={{ fontSize: '1.05rem' }}>Trend Analysis — 6-Month Trajectory</h4>
            {isPinned && (
              <span className="badge badge-orange">
                <Pin size={11} />
                PINNED
              </span>
            )}
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {[
              { id: 'throughput', label: 'Throughput (M)' },
              { id: 'conversion', label: 'Success %' },
              { id: 'efficiency', label: 'Efficiency' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setChartMetric(m.id)}
                className={`btn btn-sm ${chartMetric === m.id ? 'btn-primary' : 'btn-secondary'}`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ width: '100%', height: 225 }}>
          <ResponsiveContainer>
            <LineChart data={source.monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
              <XAxis dataKey="month" stroke="#8494ad" fontSize={12} />
              <YAxis stroke="#8494ad" fontSize={12} />
              <Tooltip
                contentStyle={{
                  background: '#09101d',
                  border: '1px solid rgba(34,211,238,0.35)',
                  borderRadius: 10,
                  color: '#f8fafc',
                }}
              />
              <Line
                type="monotone"
                dataKey={chartMetric}
                stroke="#22d3ee"
                strokeWidth={3}
                dot={{ r: 4, fill: '#22d3ee' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="col-span-5 cyber-card-static" style={{ padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <BarChart3 size={18} style={{ color: '#60a5fa' }} />
          <h4 style={{ fontSize: '1.05rem' }}>Domain Score vs Target</h4>
        </div>
        <div style={{ width: '100%', height: 225 }}>
          <ResponsiveContainer>
            <BarChart data={source.domainBreakdown}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
              <XAxis dataKey="domain" stroke="#8494ad" fontSize={11} />
              <YAxis domain={[70, 100]} stroke="#8494ad" fontSize={11} />
              <Tooltip
                contentStyle={{
                  background: '#09101d',
                  border: '1px solid rgba(59,130,246,0.4)',
                  borderRadius: 10,
                  color: '#f8fafc',
                }}
              />
              <Bar dataKey="score" name="Actual %" fill="#3b82f6" radius={[5, 5, 0, 0]} />
              <Bar dataKey="target" name="Target %" fill="#f97316" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const historicalCard = (isPinned) =>
    source.historicalComparison ? (
      <div className="cyber-card-static" style={{ padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <History size={17} className="text-cyan" />
          <h4 style={{ fontSize: '1.04rem' }}>Historical Comparisons</h4>
          {isPinned && (
            <span className="badge badge-orange">
              <Pin size={11} />
              PINNED P0
            </span>
          )}
        </div>
        <div className="grid-3" style={{ gap: 12 }}>
          {source.historicalComparison.map((item) => (
            <div
              key={item.metric}
              style={{
                padding: 13,
                borderRadius: 10,
                background: 'var(--bg-surface)',
                border: '1px solid rgba(56, 189, 248, 0.18)',
              }}
            >
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 4 }}>
                {item.metric}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-strong)' }}>
                  {item.current}
                </span>
                <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--cyan)' }}>
                  vs {item.previous} ({item.change})
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    ) : null;

  const sectionDefs = [
    {
      id: 'performance_summary',
      show: activeTab === 'all' || activeTab === 'metrics',
      render: (isPinned) => summaryCard(isPinned),
    },
    {
      id: 'important_metrics',
      show: activeTab === 'all' || activeTab === 'metrics',
      render: (isPinned) => kpisCard(isPinned),
    },
    {
      id: 'performance_charts',
      show: activeTab === 'all' || activeTab === 'visuals',
      render: (isPinned) => chartsCard(isPinned),
    },
    {
      id: 'historical_comparison',
      show: activeTab === 'all' || activeTab === 'metrics',
      render: (isPinned) => historicalCard(isPinned),
    },
    {
      id: 'report_generation',
      show: activeTab === 'all' || activeTab === 'export',
      render: (isPinned) => reportBuilderCard(isPinned),
    },
  ];

  const effectivePinned = actionFirst
    ? Array.from(new Set([...(pinnedComponents || []), 'report_generation']))
    : pinnedComponents;

  const ordered = orderDashboardSections(sectionDefs, componentConfig, effectivePinned);

  return (
    <div className="animate-morph" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {ordered
        .filter((s) => s.show)
        .map((s) => (
          <React.Fragment key={s.id}>{s.render(s.isPinned)}</React.Fragment>
        ))}
    </div>
  );
}
