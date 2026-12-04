import React, { useState } from 'react';
import { History, Users, ShieldAlert, Search, Activity, Pin } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { RECENT_ACTIVITIES_DATA } from '../../data/demoData';
import { orderDashboardSections } from '../../registry/componentRegistry';

export default function RecentActivitiesDashboard({
  activeTab,
  actionFirst,
  data,
  componentConfig,
  pinnedComponents,
}) {
  const source = data || RECENT_ACTIVITIES_DATA;
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filteredFeed = source.feed.filter((item) => {
    const matchCat = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      item.actor.toLowerCase().includes(q) ||
      item.action.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const anomaliesPanel = (isPinned) => (
    <div className="cyber-card-static" style={{ padding: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <ShieldAlert size={18} className="text-orange" />
        <h4 style={{ fontSize: '1.05rem' }}>Unusual Behaviour & Behavioral Anomaly Signals</h4>
        {isPinned && (
          <span className="badge badge-orange">
            <Pin size={11} />
            PINNED P0
          </span>
        )}
      </div>
      <div className="grid-2" style={{ gap: 12 }}>
        {source.anomalies.map((anom) => (
          <div
            key={anom.title}
            style={{
              padding: 14,
              borderRadius: 11,
              background: 'var(--bg-surface)',
              border: '1px solid rgba(249, 115, 22, 0.35)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{anom.title}</span>
              <span className={`badge ${anom.severity === 'High' ? 'badge-rose' : 'badge-amber'}`}>
                {anom.severity}
              </span>
            </div>
            <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>{anom.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const mainStreamAndSidebar = (isPinned) => (
    <div className="grid-12">
      {(activeTab === 'all' || activeTab === 'anomalies') && (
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
              <History size={18} className="text-cyan" />
              <h4 style={{ fontSize: '1.08rem' }}>Recent Activity Stream</h4>
              {isPinned && (
                <span className="badge badge-orange">
                  <Pin size={11} />
                  PINNED
                </span>
              )}
            </div>

            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter actor or event..."
                className="cyber-input"
                style={{ padding: '7px 10px 7px 30px', fontSize: '0.82rem', width: 195 }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 14 }}>
            {['All', 'Auth', 'Deployments', 'API', 'Admin'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-secondary'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filteredFeed.map((ev) => (
              <div
                key={ev.id}
                style={{
                  padding: '12px 14px',
                  borderRadius: 11,
                  background: 'var(--bg-surface)',
                  border: '1px solid rgba(56, 189, 248, 0.16)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                    <span className="badge badge-cyan">{ev.category}</span>
                    <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-strong)' }}>{ev.actor}</span>
                  </div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{ev.action}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 4 }}>
                    {ev.time}
                  </div>
                  <span
                    className={`badge ${
                      ev.risk === 'Unusual'
                        ? 'badge-rose'
                        : ev.risk === 'Flagged'
                        ? 'badge-amber'
                        : 'badge-emerald'
                    }`}
                  >
                    {ev.risk}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div
        className={activeTab === 'velocity' || activeTab === 'actors' ? 'col-span-12' : 'col-span-5'}
        style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
      >
        {(activeTab === 'all' || activeTab === 'velocity') && (
          <div className="cyber-card-static" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Activity size={17} className="text-cyan" />
              <h4 style={{ fontSize: '1.02rem' }}>Hourly Activity Velocity</h4>
            </div>
            <div style={{ width: '100%', height: 190 }}>
              <ResponsiveContainer>
                <BarChart data={source.hourlyVelocity}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis dataKey="slot" stroke="#8494ad" fontSize={11} />
                  <YAxis stroke="#8494ad" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      background: '#09101d',
                      border: '1px solid rgba(34,211,238,0.35)',
                      borderRadius: 10,
                      color: '#f8fafc',
                    }}
                  />
                  <Bar dataKey="api" name="API Calls" fill="#22d3ee" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="auth" name="Auth Events" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {(activeTab === 'all' || activeTab === 'actors') && (
          <div className="cyber-card-static" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <Users size={17} className="text-cyan" />
              <h4 style={{ fontSize: '1.02rem' }}>Top Active Actors</h4>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
              {source.topActors.map((actor) => (
                <div key={actor.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 4 }}>
                    <span className="mono" style={{ color: 'var(--text-strong)' }}>{actor.name}</span>
                    <span className="mono" style={{ color: 'var(--cyan)' }}>{actor.events} events</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${actor.share * 2}%`,
                        background: 'linear-gradient(90deg, var(--blue), var(--cyan))',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const sections = [
    {
      id: 'activity_stream',
      show: true,
      render: (isPinned) => mainStreamAndSidebar(isPinned),
    },
    {
      id: 'behavioral_anomalies',
      show: activeTab === 'all' || activeTab === 'anomalies',
      render: (isPinned) => anomaliesPanel(isPinned),
    },
  ];

  const effectivePinned = actionFirst
    ? Array.from(new Set([...(pinnedComponents || []), 'behavioral_anomalies']))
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
