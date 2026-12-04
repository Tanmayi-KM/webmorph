import React from 'react';
import {
  CreditCard,
  Activity,
  FileBarChart2,
  AlertOctagon,
  History,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { SAMPLE_TASKS } from '../../utils/intentEngine';

const ICONS = {
  failed_transactions: CreditCard,
  system_health: Activity,
  performance_report: FileBarChart2,
  urgent_issues: AlertOctagon,
  recent_activities: History,
};

export default function DefaultOverviewDashboard({ onSelectSample }) {
  return (
    <div className="animate-morph">
      <div
        className="cyber-card-static"
        style={{
          padding: 24,
          marginBottom: 18,
          background: 'linear-gradient(135deg, rgba(14, 24, 42, 0.92), rgba(8, 14, 26, 0.95))',
          borderColor: 'rgba(56, 189, 248, 0.28)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="badge badge-cyan" style={{ marginBottom: 10 }}>
              <Sparkles size={13} />
              NEUTRAL BASELINE LAYOUT (PRE-MORPH)
            </div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: 6 }}>
              Static Baseline View — Awaiting Your Objective
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', maxWidth: 680 }}>
              Right now, all platform domains have equal neutral priority. Enter an objective above
              or pick any scenario below to watch WebMorph restructure grids, charts, navigation,
              and controls in real time.
            </p>
          </div>
          <div
            style={{
              padding: '12px 16px',
              borderRadius: 12,
              background: 'rgba(5, 8, 15, 0.78)',
              border: '1px solid rgba(148, 163, 184, 0.16)',
            }}
          >
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              PLATFORM SNAPSHOT (DEMO DATA)
            </div>
            <div style={{ display: 'flex', gap: 18, marginTop: 6 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--cyan)' }}>99.94%</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Uptime</div>
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', color: '#fb7185' }}>142</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Failed Txns</div>
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--orange-soft)' }}>2 P0/P1</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Urgent</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Equal-weight launcher cards */}
      <div className="grid-3" style={{ gap: 16 }}>
        {SAMPLE_TASKS.map((task) => {
          const Icon = ICONS[task.id] || Sparkles;
          return (
            <button
              key={task.id}
              type="button"
              onClick={() => onSelectSample(task.prompt)}
              className="cyber-card"
              style={{
                padding: 20,
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      display: 'grid',
                      placeItems: 'center',
                      background: 'rgba(34, 211, 238, 0.12)',
                      border: '1px solid rgba(34, 211, 238, 0.35)',
                    }}
                  >
                    <Icon size={18} className="text-cyan" />
                  </div>
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--orange-soft)' }}>
                    {task.category}
                  </span>
                </div>
                <h4 style={{ fontSize: '1.02rem', marginBottom: 6 }}>{task.prompt}</h4>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                  Morphs into: <span style={{ color: 'var(--text-secondary)' }}>{task.layoutName}</span>
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--cyan)', fontSize: '0.84rem', fontWeight: 600 }}>
                Transform to this mode
                <ArrowRight size={14} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
