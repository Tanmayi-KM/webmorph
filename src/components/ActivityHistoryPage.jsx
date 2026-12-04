import React, { useEffect, useState } from 'react';
import { History, RefreshCw, Play, Layers, Database } from 'lucide-react';
import { fetchTasksApi, fetchLayoutsApi } from '../services/api';

export default function ActivityHistoryPage({ onRunPrompt, onRestoreLayoutRecord }) {
  const [tasks, setTasks] = useState([]);
  const [activities, setActivities] = useState([]);
  const [layoutHistory, setLayoutHistory] = useState([]);
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [taskRes, layoutRes] = await Promise.all([
        fetchTasksApi(30),
        fetchLayoutsApi(15),
      ]);
      setTasks(taskRes?.tasks || []);
      setActivities(taskRes?.activities || []);
      setLayoutHistory(layoutRes?.layoutHistory || []);
    } catch {
      // handled cleanly via empty states
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const filteredActivities =
    typeFilter === 'ALL'
      ? activities
      : activities.filter((a) => a.activityType === typeFilter);

  const uniqueTypes = ['ALL', ...Array.from(new Set(activities.map((a) => a.activityType)))];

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
              PERSISTENT AUDIT & TASK HISTORY
            </div>
            <h2 className="section-title">
              Activity <span className="text-cyan">History</span> & Layout Snapshots
            </h2>
            <p className="section-subtitle">
              Every task classification, dashboard transformation, saved layout, feedback signal,
              and report export is persisted in SQLite across server restarts.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <span className="badge badge-emerald">
              <Database size={13} />
              SQLITE PERSISTENT LOGS
            </span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={loadAll} disabled={loading}>
              <RefreshCw size={14} />
              Refresh
            </button>
          </div>
        </div>

        <div className="grid-12" style={{ gap: 22 }}>
          {/* Left: Activity Stream */}
          <div className="col-span-7 cyber-card-static" style={{ padding: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <History size={18} className="text-cyan" />
              <h3 style={{ fontSize: '1.1rem' }}>System & User Activity Log</h3>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 14 }}>
              {uniqueTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTypeFilter(type)}
                  className={`btn btn-sm ${typeFilter === type ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {type}
                </button>
              ))}
            </div>

            {filteredActivities.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                No activity logs recorded yet. Transform a workspace to start logging.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 9, maxHeight: 460, overflowY: 'auto' }}>
                {filteredActivities.map((act) => (
                  <div
                    key={act.id}
                    style={{
                      padding: '11px 14px',
                      borderRadius: 10,
                      background: 'rgba(6, 10, 18, 0.78)',
                      borderLeft: '3px solid var(--cyan)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 12,
                    }}
                  >
                    <div>
                      <span className="badge badge-blue" style={{ marginBottom: 5 }}>
                        {act.activityType}
                      </span>
                      <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                        {act.activityDescription}
                      </div>
                    </div>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', flexShrink: 0 }}>
                      {new Date(act.createdAt).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Task History + Layout Snapshots */}
          <div className="col-span-5" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="cyber-card-static" style={{ padding: 22 }}>
              <h3 style={{ fontSize: '1.08rem', marginBottom: 12 }}>Recent User Tasks</h3>
              {tasks.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>No saved user tasks yet.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 9, maxHeight: 220, overflowY: 'auto' }}>
                  {tasks.map((t) => (
                    <div
                      key={t.id}
                      style={{
                        padding: 11,
                        borderRadius: 10,
                        background: 'rgba(6, 10, 18, 0.78)',
                        border: '1px solid rgba(56, 189, 248, 0.16)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>{t.userInput}</div>
                        <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--cyan)' }}>
                          {t.detectedIntent} ({t.confidence}%)
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onRunPrompt(t.userInput)}
                      >
                        <Play size={12} />
                        Run
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="cyber-card-static" style={{ padding: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <Layers size={17} className="text-orange" />
                <h3 style={{ fontSize: '1.08rem' }}>Previous Layout Snapshots</h3>
              </div>
              {layoutHistory.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                  No layout snapshots yet.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 9, maxHeight: 220, overflowY: 'auto' }}>
                  {layoutHistory.map((lay) => (
                    <div
                      key={lay.id}
                      style={{
                        padding: 11,
                        borderRadius: 10,
                        background: 'rgba(6, 10, 18, 0.78)',
                        border: '1px solid rgba(249, 115, 22, 0.25)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>{lay.layoutName}</div>
                        <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          {lay.intent} • {new Date(lay.createdAt).toLocaleTimeString()}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-orange btn-sm"
                        onClick={() => onRestoreLayoutRecord(lay)}
                      >
                        Restore
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
