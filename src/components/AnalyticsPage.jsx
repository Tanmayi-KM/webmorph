import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  RefreshCw,
  Layers,
  ThumbsUp,
  Activity,
  Database,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { fetchAnalyticsApi } from '../services/api';

export default function AnalyticsPage({ onRunPrompt }) {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadAnalytics = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchAnalyticsApi();
      setAnalytics(res);
    } catch (err) {
      setError(err.message || 'Failed to load analytics from SQLite.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  return (
    <section className="section" style={{ paddingTop: 48 }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 16,
            marginBottom: 28,
          }}
        >
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="section-label">
              <span className="section-label-dot" />
              LIVE APPLICATION ANALYTICS
            </div>
            <h2 className="section-title">
              Intent & Transformation <span className="text-cyan">Telemetry</span>
            </h2>
            <p className="section-subtitle">
              Real metrics aggregated from SQLite tables (UserTask, DashboardLayout, Feedback, and
              ActivityHistory) across your sessions.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <span className="badge badge-emerald">
              <Database size={13} />
              LIVE SQLITE AGGREGATION
            </span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={loadAnalytics} disabled={loading}>
              <RefreshCw size={14} />
              Refresh
            </button>
          </div>
        </div>

        {error && (
          <div className="cyber-card-static" style={{ padding: 18, marginBottom: 20, borderColor: 'rgba(244,63,94,0.45)', color: '#fda4af' }}>
            {error}
          </div>
        )}

        {loading && !analytics ? (
          <div className="cyber-card-static" style={{ padding: 32, textAlign: 'center', color: 'var(--text-muted)' }}>
            Loading live SQLite analytics...
          </div>
        ) : analytics ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Top Summary Metrics */}
            <div className="grid-4">
              <div className="cyber-card-static" style={{ padding: 18 }}>
                <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>STORED USER TASKS</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, marginTop: 4 }}>{analytics.summary.totalTasks}</div>
              </div>
              <div className="cyber-card-static" style={{ padding: 18 }}>
                <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>LAYOUT TRANSFORMATIONS</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--cyan)', marginTop: 4 }}>
                  {analytics.summary.totalTransformations}
                </div>
              </div>
              <div className="cyber-card-static" style={{ padding: 18 }}>
                <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>FEEDBACK RATINGS</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, color: '#34d399', marginTop: 4 }}>
                  {analytics.feedbackStats.helpful} Helpful / {analytics.feedbackStats.notHelpful} Not Helpful
                </div>
              </div>
              <div className="cyber-card-static" style={{ padding: 18 }}>
                <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>RECENT AUDIT EVENTS</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--orange-soft)', marginTop: 4 }}>
                  {analytics.summary.totalActivities}
                </div>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid-2" style={{ gap: 20 }}>
              <div className="cyber-card-static" style={{ padding: 22 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <BarChart3 size={18} className="text-cyan" />
                  <h3 style={{ fontSize: '1.08rem' }}>Most Frequently Selected Intents</h3>
                </div>
                {analytics.frequentIntents.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Transform a workspace in Live Workspace to populate intent statistics.
                  </p>
                ) : (
                  <div style={{ width: '100%', height: 240 }}>
                    <ResponsiveContainer>
                      <BarChart data={analytics.frequentIntents}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                        <XAxis dataKey="intent" stroke="#8494ad" fontSize={11} />
                        <YAxis allowDecimals={false} stroke="#8494ad" fontSize={11} />
                        <Tooltip contentStyle={{ background: '#09101d', border: '1px solid rgba(34,211,238,0.35)', borderRadius: 10 }} />
                        <Bar dataKey="count" name="Selections" fill="#22d3ee" radius={[5, 5, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>

              <div className="cyber-card-static" style={{ padding: 22 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <Layers size={18} style={{ color: '#60a5fa' }} />
                  <h3 style={{ fontSize: '1.08rem' }}>Most Used Dashboard Components</h3>
                </div>
                {analytics.topComponents.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    No component usage logged yet. Run a dashboard transformation to record usage.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {analytics.topComponents.map((comp) => {
                      const max = analytics.topComponents[0]?.count || 1;
                      const pct = Math.round((comp.count / max) * 100);
                      return (
                        <div key={comp.component}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: 4 }}>
                            <span>{comp.component}</span>
                            <span className="mono text-cyan">{comp.count} renders</span>
                          </div>
                          <div className="progress-track">
                            <div className="progress-fill" style={{ width: `${pct}%`, background: 'linear-gradient(90deg, var(--blue), var(--cyan))' }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Feedback Breakdown + Recent Task History */}
            <div className="grid-12" style={{ gap: 20 }}>
              <div className="col-span-4 cyber-card-static" style={{ padding: 22 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <ThumbsUp size={17} className="text-cyan" />
                  <h3 style={{ fontSize: '1.05rem' }}>User Feedback Breakdown</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: 12, borderRadius: 10, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)' }}>
                    <span>Helpful Votes</span>
                    <strong className="mono" style={{ color: '#34d399' }}>{analytics.feedbackStats.helpful}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: 12, borderRadius: 10, background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.3)' }}>
                    <span>Not Helpful Votes</span>
                    <strong className="mono" style={{ color: 'var(--orange-soft)' }}>{analytics.feedbackStats.notHelpful}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: 12, borderRadius: 10, background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)' }}>
                    <span>Written Notes</span>
                    <strong className="mono" style={{ color: '#93c5fd' }}>{analytics.feedbackStats.notes}</strong>
                  </div>
                </div>
              </div>

              <div className="col-span-8 cyber-card-static" style={{ padding: 22 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <Activity size={17} className="text-cyan" />
                  <h3 style={{ fontSize: '1.05rem' }}>Recent Stored Tasks</h3>
                </div>
                {analytics.recentTasks.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No tasks stored yet.</p>
                ) : (
                  <div className="data-table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>User Input</th>
                          <th>Detected Intent</th>
                          <th>Confidence</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {analytics.recentTasks.map((t) => (
                          <tr key={t.id}>
                            <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{t.userInput}</td>
                            <td><span className="badge badge-cyan">{t.detectedIntent}</span></td>
                            <td className="mono">{t.confidence}%</td>
                            <td>
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => onRunPrompt(t.userInput)}
                              >
                                Re-run
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
