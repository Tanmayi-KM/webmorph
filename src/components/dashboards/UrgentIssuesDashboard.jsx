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
} from 'lucide-react';
import { URGENT_ISSUES_DATA } from '../../data/demoData';

export default function UrgentIssuesDashboard({ activeTab, actionFirst, data }) {
  const source = data || URGENT_ISSUES_DATA;
  const [alertState, setAlertState] = useState({});
  const [completedSteps, setCompletedSteps] = useState({});

  const toggleStep = (id) => {
    setCompletedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = source.recommendedActions.filter(
    (a) => completedSteps[a.id]
  ).length;
  const mitigationPct = Math.round(
    (completedCount / source.recommendedActions.length) * 100
  );

  const runbookCard = (
    <div className="cyber-card-static" style={{ padding: 20, borderColor: 'rgba(249, 115, 22, 0.4)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ShieldCheck size={18} className="text-orange" />
          <h4 style={{ fontSize: '1.08rem' }}>Recommended Actions (Incident Runbook)</h4>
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
                background: checked ? 'rgba(16, 185, 129, 0.1)' : 'rgba(6, 10, 18, 0.85)',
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
                    color: checked ? 'var(--text-muted)' : '#fff',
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

  return (
    <div className="animate-morph" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* P0/P1 Critical Alerts Full-Width Priority Banner */}
      {(activeTab === 'all' || activeTab === 'critical') && (
        <div
          className="cyber-card-static"
          style={{
            padding: 20,
            borderColor: 'rgba(244, 63, 94, 0.5)',
            background: 'linear-gradient(135deg, rgba(45, 12, 24, 0.72), rgba(11, 16, 28, 0.96))',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <AlertOctagon size={20} style={{ color: '#fb7185' }} />
              <h4 style={{ fontSize: '1.14rem', color: '#fff' }}>Critical Alerts — Immediate Action Required</h4>
            </div>
            <span className="badge badge-rose">INCIDENT COMMAND MODE</span>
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
                    background: status === 'Resolved' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(7, 10, 18, 0.88)',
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
                    {alert.affected} • Owner: <strong style={{ color: '#fff' }}>{alert.owner}</strong>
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
      )}

      {actionFirst && (activeTab === 'all' || activeTab === 'runbook') && runbookCard}

      <div className="grid-12">
        {/* High-Priority Issues */}
        {(activeTab === 'all' || activeTab === 'issues') && (
          <div className={activeTab === 'issues' ? 'col-span-12 cyber-card-static' : 'col-span-7 cyber-card-static'} style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <Flame size={18} className="text-orange" />
              <h4 style={{ fontSize: '1.08rem' }}>High-Priority Issues</h4>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
              {source.highPriorityIssues.map((iss) => (
                <div
                  key={iss.id}
                  style={{
                    padding: 14,
                    borderRadius: 11,
                    background: 'rgba(6, 10, 18, 0.85)',
                    border: '1px solid rgba(249, 115, 22, 0.28)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--cyan)' }}>{iss.id}</span>
                      <span className={`badge ${iss.severity === 'High' ? 'badge-orange' : 'badge-amber'}`}>
                        {iss.severity}
                      </span>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{iss.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 2 }}>
                      Blast Radius: {iss.blastRadius}
                    </div>
                  </div>
                  <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--orange-soft)' }}>
                    Target ETA: {iss.eta}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* System Warnings */}
        {(activeTab === 'all' || activeTab === 'issues') && (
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
        )}
      </div>

      {/* Incident Timeline */}
      {source.incidentTimeline && (activeTab === 'all' || activeTab === 'issues') && (
        <div className="cyber-card-static" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Clock size={17} className="text-cyan" />
            <h4 style={{ fontSize: '1.05rem' }}>Incident Timeline</h4>
          </div>
          <div className="grid-4" style={{ gap: 10 }}>
            {source.incidentTimeline.map((item) => (
              <div
                key={`${item.time}-${item.stage}`}
                style={{
                  padding: 12,
                  borderRadius: 10,
                  background: 'rgba(6, 10, 18, 0.85)',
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
      )}

      {!actionFirst && (activeTab === 'all' || activeTab === 'runbook') && runbookCard}
    </div>
  );
}
