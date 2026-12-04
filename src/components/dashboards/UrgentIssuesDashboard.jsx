import React, { useState } from 'react';
import {
  AlertOctagon,
  Flame,
  AlertTriangle,
  CheckSquare,
  Square,
  ShieldCheck,
  BellRing,
  Clock,
  Download,
  Pin,
} from 'lucide-react';
import { URGENT_ISSUES_DATA } from '../../data/demoData';
import { orderDashboardSections } from '../../registry/componentRegistry';
import { downloadReportFromBackend } from '../../services/api';

const ISSUE_STATUSES = ['Investigating', 'Mitigating', 'Resolved'];

export default function UrgentIssuesDashboard({
  activeTab,
  actionFirst,
  data,
  componentConfig,
  pinnedComponents,
}) {
  const source = data || URGENT_ISSUES_DATA;
  const [alertState, setAlertState] = useState({});
  const [issueStatuses, setIssueStatuses] = useState({});
  const [completedSteps, setCompletedSteps] = useState({});
  const [exportNotice, setExportNotice] = useState('');

  const toggleStep = (id) => {
    setCompletedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = source.recommendedActions.filter((a) => completedSteps[a.id]).length;
  const mitigationPct = Math.round((completedCount / source.recommendedActions.length) * 100);

  const resolvedIssuesCount = source.highPriorityIssues.filter(
    (iss) => (issueStatuses[iss.id] || 'Investigating') === 'Resolved'
  ).length;

  const handleExport = async (format) => {
    try {
      const filename = await downloadReportFromBackend({
        intent: 'URGENT_ISSUES',
        format,
      });
      setExportNotice(`Downloaded ${filename}`);
      setTimeout(() => setExportNotice(''), 3500);
    } catch {
      setExportNotice('Export failed — verify backend connection.');
    }
  };

  const criticalAlertsSection = (isPinned) => (
    <div
      className="cyber-card-static"
      style={{
        padding: 20,
        borderColor: 'rgba(244, 63, 94, 0.5)',
        background: 'var(--bg-war-room)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 14,
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
          <AlertOctagon size={20} style={{ color: '#fb7185' }} />
          <h4 style={{ fontSize: '1.14rem', color: 'var(--text-strong)' }}>
            Critical Alerts — Immediate Action Required
          </h4>
          {isPinned && (
            <span className="badge badge-orange">
              <Pin size={11} />
              PINNED P0
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {exportNotice && (
            <span className="mono" style={{ fontSize: '0.74rem', color: '#34d399' }}>
              {exportNotice}
            </span>
          )}
          <span className="badge badge-rose">INCIDENT COMMAND MODE</span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleExport('csv')}>
            <Download size={13} />
            CSV
          </button>
          <button type="button" className="btn btn-orange btn-sm" onClick={() => handleExport('pdf')}>
            <Download size={13} />
            PDF
          </button>
        </div>
      </div>

      <div className="grid-2" style={{ gap: 14 }}>
        {source.criticalAlerts.map((alert) => {
          const status = alertState[alert.id] || 'Active';
          return (
            <div
              key={alert.id}
              style={{
                padding: 16,
                borderRadius: 13,
                background: status === 'Resolved' ? 'rgba(16, 185, 129, 0.1)' : 'var(--bg-surface)',
                border: `1px solid ${
                  status === 'Resolved' ? 'rgba(16, 185, 129, 0.45)' : 'rgba(244, 63, 94, 0.45)'
                }`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, gap: 8 }}>
                <span className={`badge ${status === 'Resolved' ? 'badge-emerald' : 'badge-rose'}`}>
                  {alert.id} • {status === 'Resolved' ? 'MITIGATED' : alert.priority}
                </span>
                <span className="mono" style={{ fontSize: '0.74rem', color: '#fbbf24' }}>
                  {alert.slaRemaining}
                </span>
              </div>

              <div style={{ fontWeight: 700, fontSize: '0.98rem', marginBottom: 6 }}>{alert.title}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
                {alert.affected} • Owner: <strong style={{ color: 'var(--text-strong)' }}>{alert.owner}</strong>
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-orange btn-sm"
                  disabled={status !== 'Active'}
                  onClick={() => setAlertState((prev) => ({ ...prev, [alert.id]: 'Acknowledged' }))}
                >
                  <BellRing size={13} />
                  {status === 'Acknowledged' ? 'Acknowledged' : 'Acknowledge'}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={status === 'Resolved'}
                  onClick={() => setAlertState((prev) => ({ ...prev, [alert.id]: 'Resolved' }))}
                >
                  {status === 'Resolved' ? 'Marked Resolved' : 'Mark Mitigated'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const issuesAndWarningsSection = (isPinned) => (
    <div className="grid-12">
      <div className={activeTab === 'issues' ? 'col-span-12 cyber-card-static' : 'col-span-7 cyber-card-static'} style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Flame size={18} className="text-orange" />
            <h4 style={{ fontSize: '1.08rem' }}>High-Priority Issues & Resolution Tracking</h4>
            {isPinned && (
              <span className="badge badge-orange">
                <Pin size={11} />
                PINNED
              </span>
            )}
          </div>
          <span className="badge badge-cyan">
            {resolvedIssuesCount}/{source.highPriorityIssues.length} Resolved
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          {source.highPriorityIssues.map((iss) => {
            const currentStatus = issueStatuses[iss.id] || 'Investigating';
            return (
              <div
                key={iss.id}
                style={{
                  padding: 14,
                  borderRadius: 11,
                  background: currentStatus === 'Resolved' ? 'rgba(16, 185, 129, 0.08)' : 'var(--bg-surface)',
                  border: `1px solid ${
                    currentStatus === 'Resolved' ? 'rgba(16, 185, 129, 0.35)' : 'rgba(249, 115, 22, 0.28)'
                  }`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                    <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--cyan)' }}>{iss.id}</span>
                    <span className={`badge ${iss.severity === 'High' ? 'badge-orange' : 'badge-amber'}`}>
                      {iss.severity} Severity
                    </span>
                    <span
                      className={`badge ${
                        currentStatus === 'Resolved'
                          ? 'badge-emerald'
                          : currentStatus === 'Mitigating'
                          ? 'badge-cyan'
                          : 'badge-rose'
                      }`}
                    >
                      {currentStatus}
                    </span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{iss.title}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
                    Blast Radius: {iss.blastRadius} • Target ETA: <span className="text-orange">{iss.eta}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                  {ISSUE_STATUSES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setIssueStatuses((prev) => ({ ...prev, [iss.id]: st }))}
                      className={`btn btn-sm ${currentStatus === st ? 'btn-primary' : 'btn-secondary'}`}
                      style={{ padding: '5px 9px', fontSize: '0.74rem' }}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className={activeTab === 'issues' ? 'col-span-12 cyber-card-static' : 'col-span-5 cyber-card-static'} style={{ padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <AlertTriangle size={18} style={{ color: '#fbbf24' }} />
          <h4 style={{ fontSize: '1.08rem' }}>System Warnings</h4>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {source.systemWarnings.map((warn) => (
            <div
              key={warn}
              style={{
                padding: '12px 13px',
                borderRadius: 10,
                background: 'rgba(245, 158, 11, 0.08)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                fontSize: '0.86rem',
                color: 'var(--text-secondary)',
              }}
            >
              {warn}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const timelineSection = (isPinned) =>
    source.incidentTimeline ? (
      <div className="cyber-card-static" style={{ padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Clock size={17} className="text-cyan" />
          <h4 style={{ fontSize: '1.05rem' }}>Incident Timeline</h4>
          {isPinned && (
            <span className="badge badge-orange">
              <Pin size={11} />
              PINNED P0
            </span>
          )}
        </div>
        <div className="grid-4" style={{ gap: 10 }}>
          {source.incidentTimeline.map((item) => (
            <div
              key={`${item.time}-${item.stage}`}
              style={{
                padding: 12,
                borderRadius: 10,
                background: 'var(--bg-surface)',
                borderLeft: '3px solid var(--orange)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--cyan)' }}>{item.time}</span>
                <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--orange-soft)' }}>{item.stage}</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{item.event}</div>
            </div>
          ))}
        </div>
      </div>
    ) : null;

  const runbookCard = (isPinned) => (
    <div className="cyber-card-static" style={{ padding: 20, borderColor: 'rgba(249, 115, 22, 0.4)' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ShieldCheck size={18} className="text-orange" />
          <h4 style={{ fontSize: '1.08rem' }}>Recommended Actions (Incident Runbook)</h4>
          {isPinned && (
            <span className="badge badge-orange">
              <Pin size={11} />
              PINNED P0
            </span>
          )}
        </div>
        <span className="badge badge-cyan">{mitigationPct}% Mitigated</span>
      </div>

      <div className="progress-track" style={{ marginBottom: 14 }}>
        <div
          className="progress-fill"
          style={{
            width: `${mitigationPct}%`,
            background: 'linear-gradient(90deg, var(--orange), var(--cyan))',
          }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {source.recommendedActions.map((act) => {
          const checked = Boolean(completedSteps[act.id]);
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => toggleStep(act.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                padding: '11px 13px',
                borderRadius: 10,
                cursor: 'pointer',
                textAlign: 'left',
                background: checked ? 'rgba(16, 185, 129, 0.1)' : 'var(--bg-surface)',
                border: `1px solid ${checked ? 'rgba(16, 185, 129, 0.42)' : 'rgba(148, 163, 184, 0.18)'}`,
                color: 'var(--text-primary)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {checked ? (
                  <CheckSquare size={17} style={{ color: '#34d399', flexShrink: 0 }} />
                ) : (
                  <Square size={17} className="text-orange" style={{ flexShrink: 0 }} />
                )}
                <span
                  style={{
                    fontSize: '0.88rem',
                    textDecoration: checked ? 'line-through' : 'none',
                    color: checked ? 'var(--text-muted)' : 'var(--text-strong)',
                  }}
                >
                  {act.step}
                </span>
              </div>
              <span className={`badge ${act.urgency === 'Immediate' ? 'badge-rose' : 'badge-amber'}`}>
                {act.urgency}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );

  const sections = [
    {
      id: 'critical_alerts',
      show: activeTab === 'all' || activeTab === 'critical',
      render: (isPinned) => criticalAlertsSection(isPinned),
    },
    {
      id: 'high_priority_issues',
      show: activeTab === 'all' || activeTab === 'issues',
      render: (isPinned) => issuesAndWarningsSection(isPinned),
    },
    {
      id: 'incident_timeline',
      show: activeTab === 'all' || activeTab === 'issues',
      render: (isPinned) => timelineSection(isPinned),
    },
    {
      id: 'recommended_actions',
      show: activeTab === 'all' || activeTab === 'runbook',
      render: (isPinned) => runbookCard(isPinned),
    },
  ];

  const effectivePinned = actionFirst
    ? Array.from(new Set([...(pinnedComponents || []), 'recommended_actions']))
    : pinnedComponents;

  const ordered = orderDashboardSections(sections, componentConfig, effectivePinned);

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
