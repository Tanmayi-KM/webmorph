import React from 'react';
import {
  BrainCircuit,
  LayoutGrid,
  ShieldCheck,
  TrendingUp,
  Server,
  Landmark,
  Activity,
  Lock,
  Layers,
  Database,
  Code2,
} from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: BrainCircuit,
    title: 'Real-Time Intent Classification',
    desc: 'Parses natural-language objectives into operational intents with confidence scores, matched keywords, and safe fallback suggestions.',
  },
  {
    icon: LayoutGrid,
    title: 'Registry-Driven Restructuring',
    desc: 'Reorders component visibility, hierarchy, and navigation strictly from an approved React component registry—never arbitrary eval.',
  },
  {
    icon: ShieldCheck,
    title: 'Explainable & Personalized',
    desc: 'Every transformation includes a "Why This Layout?" breakdown plus persistent SQLite preferences, pinned widgets, and feedback tuning.',
  },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Understanding Your Objective', desc: 'User enters a natural-language task or selects a prompt.' },
  { step: '02', title: 'Detecting User Intent', desc: 'Express intent engine scores keywords and phrases across 5 domains.' },
  { step: '03', title: 'Selecting Relevant Components', desc: 'Central config filters and ranks approved registry modules.' },
  { step: '04', title: 'Reorganizing Workspace', desc: 'React renders updated split-panes, telemetry grids, or war-rooms.' },
  { step: '05', title: 'Learning From Feedback', desc: 'SQLite persists tasks, ratings, saved layouts, and pin weights.' },
];

const REAL_WORLD_APPS = [
  {
    icon: Landmark,
    title: 'FinTech & Payment Ops',
    desc: 'Instantly morph from executive KPIs into forensic failed-transaction traces and gateway failover controls.',
  },
  {
    icon: Server,
    title: 'Cloud SRE & Incident War-Rooms',
    desc: 'Prioritize P0/P1 critical alerts, SLA timers, and mitigation runbooks during outages.',
  },
  {
    icon: TrendingUp,
    title: 'Executive BI & Reporting',
    desc: 'Hide engineering noise and focus on historical comparisons, domain targets, and CSV/PDF exports.',
  },
  {
    icon: Lock,
    title: 'Security & Audit Investigation',
    desc: 'Surface unusual system behavior, burst token minting, and actor timelines in one workspace.',
  },
];

const TECH_STACK = [
  { name: 'React 18 + Vite', role: 'Component Registry & UI Morphing', icon: Code2 },
  { name: 'Recharts + Lucide', role: 'Animated Charts & Iconography', icon: Activity },
  { name: 'Node.js + Express', role: 'Intent, Config & Report REST APIs', icon: Layers },
  { name: 'SQLite + Prisma ORM', role: 'Persistent Tasks, Layouts & Feedback', icon: Database },
];

export default function LandingDetailsSection({ onGoToWorkspace }) {
  return (
    <div id="explore-overview">
      {/* Key Feature Highlights */}
      <section className="section" style={{ paddingTop: 24, paddingBottom: 56 }}>
        <div className="container">
          <div className="section-header">
            <div className="section-label">
              <span className="section-label-dot" />
              KEY FEATURE HIGHLIGHTS
            </div>
            <h2 className="section-title">
              Built as an <span className="text-cyan">Adaptive Enterprise Platform</span>
            </h2>
          </div>

          <div className="grid-3" style={{ gap: 20 }}>
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="cyber-card" style={{ padding: 24 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      display: 'grid',
                      placeItems: 'center',
                      background: 'rgba(34, 211, 238, 0.14)',
                      border: '1px solid rgba(34, 211, 238, 0.38)',
                      marginBottom: 14,
                    }}
                  >
                    <Icon size={20} className="text-cyan" />
                  </div>
                  <h3 style={{ fontSize: '1.14rem', marginBottom: 8 }}>{item.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section" style={{ paddingTop: 40, paddingBottom: 56 }}>
        <div className="container">
          <div className="section-header">
            <div className="section-label">
              <span className="section-label-dot" />
              HOW IT WORKS
            </div>
            <h2 className="section-title">
              Five-Stage <span className="text-cyan">Intent-to-Interface</span> Pipeline
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 16 }}>
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="cyber-card-static" style={{ padding: 20 }}>
                <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--orange-soft)', marginBottom: 8 }}>
                  STEP {item.step}
                </div>
                <h3 style={{ fontSize: '1.02rem', marginBottom: 6 }}>{item.title}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real-World Applications */}
      <section className="section" style={{ paddingTop: 40, paddingBottom: 56 }}>
        <div className="container">
          <div className="section-header">
            <div className="section-label">
              <span className="section-label-dot" />
              REAL-WORLD APPLICATIONS
            </div>
            <h2 className="section-title">
              One Adaptive Core Across <span className="text-cyan">High-Stakes Domains</span>
            </h2>
          </div>

          <div className="grid-2" style={{ gap: 20 }}>
            {REAL_WORLD_APPS.map((app) => {
              const Icon = app.icon;
              return (
                <div key={app.title} className="cyber-card" style={{ padding: 22, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 11,
                      display: 'grid',
                      placeItems: 'center',
                      background: 'rgba(59, 130, 246, 0.14)',
                      border: '1px solid rgba(59, 130, 246, 0.38)',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={19} className="text-cyan" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.08rem', marginBottom: 6 }}>{app.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{app.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="section" style={{ paddingTop: 40, paddingBottom: 64 }}>
        <div className="container">
          <div
            className="cyber-card-static"
            style={{
              padding: 26,
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              borderColor: 'rgba(34, 211, 238, 0.3)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
              <div>
                <div className="section-label" style={{ marginBottom: 8 }}>
                  <span className="section-label-dot" />
                  TECHNOLOGY STACK
                </div>
                <h2 style={{ fontSize: '1.65rem' }}>Full-Stack Architecture</h2>
              </div>
              <button type="button" className="btn btn-primary" onClick={onGoToWorkspace}>
                Open Live Workspace
              </button>
            </div>

            <div className="grid-4">
              {TECH_STACK.map((tech) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={tech.name}
                    style={{
                      padding: 16,
                      borderRadius: 12,
                      background: 'rgba(6, 10, 18, 0.72)',
                      border: '1px solid rgba(56, 189, 248, 0.2)',
                    }}
                  >
                    <Icon size={18} className="text-cyan" style={{ marginBottom: 8 }} />
                    <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 3 }}>{tech.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{tech.role}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
