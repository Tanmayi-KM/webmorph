import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Cpu,
  Layers,
  Sparkles,
  Activity,
  AlertTriangle,
  FileBarChart2,
  CreditCard,
  Compass,
} from 'lucide-react';

const HERO_MODES = [
  {
    id: 'failed_transactions',
    label: 'Investigate Failed Transactions',
    tag: 'FORENSIC SPLIT-PANE',
    nav: ['Forensics', 'Root Cause', 'Events', 'Retry Queue'],
    blocks: [
      { title: 'Failed Txn Table (142)', span: 'col-7', height: 96, tone: 'rose', role: 'P1 Primary' },
      { title: 'Root Cause Trace', span: 'col-5', height: 96, tone: 'orange', role: 'P1 Bound' },
      { title: 'Resolution Recommendations', span: 'col-12', height: 48, tone: 'cyan', role: 'Action Strip' },
    ],
  },
  {
    id: 'system_health',
    label: 'Monitor System Health',
    tag: 'LIVE TELEMETRY GRID',
    nav: ['Cluster', 'CPU/RAM', 'Network', 'Alerts'],
    blocks: [
      { title: 'CPU 61%', span: 'col-4', height: 74, tone: 'cyan', role: 'Metric' },
      { title: 'Memory 68%', span: 'col-4', height: 74, tone: 'blue', role: 'Metric' },
      { title: 'Latency 118ms', span: 'col-4', height: 74, tone: 'emerald', role: 'Metric' },
      { title: 'Cluster Topology & Alert Feed', span: 'col-12', height: 70, tone: 'cyan', role: 'Live Stream' },
    ],
  },
  {
    id: 'performance_report',
    label: 'Generate Performance Report',
    tag: 'EXECUTIVE STUDIO',
    nav: ['Overview', 'KPIs', 'Trend Charts', 'CSV/PDF Export'],
    blocks: [
      { title: 'Q4 Executive Narrative & SLA 99.94%', span: 'col-12', height: 58, tone: 'blue', role: 'Summary Lead' },
      { title: 'QoQ Trend Chart', span: 'col-8', height: 86, tone: 'cyan', role: 'Visual' },
      { title: 'Download CSV / PDF', span: 'col-4', height: 86, tone: 'orange', role: 'Export CTA' },
    ],
  },
];

const TONE_STYLES = {
  rose: { bg: 'rgba(244, 63, 94, 0.14)', border: 'rgba(244, 63, 94, 0.45)', text: '#fda4af' },
  orange: { bg: 'rgba(249, 115, 22, 0.14)', border: 'rgba(249, 115, 22, 0.45)', text: '#fdba74' },
  cyan: { bg: 'rgba(34, 211, 238, 0.13)', border: 'rgba(34, 211, 238, 0.42)', text: '#67e8f9' },
  blue: { bg: 'rgba(59, 130, 246, 0.15)', border: 'rgba(59, 130, 246, 0.42)', text: '#93c5fd' },
  emerald: { bg: 'rgba(16, 185, 129, 0.14)', border: 'rgba(16, 185, 129, 0.42)', text: '#6ee7b7' },
};

export default function HeroSection({ onExploreWebMorph, onLiveDemo, onLaunchIntent }) {
  const [previewIdx, setPreviewIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setPreviewIdx((prev) => (prev + 1) % HERO_MODES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_MODES[previewIdx];

  return (
    <section id="home" className="section" style={{ paddingTop: 58, paddingBottom: 72 }}>
      <div className="container">
        <div className="grid-12" style={{ alignItems: 'center', gap: 32 }}>
          <div className="col-span-6">
            <div className="section-label">
              <span className="section-label-dot" />
              WEBMORPH // INTENT-ADAPTIVE INTELLIGENCE PLATFORM
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.1rem, 4.3vw, 3.45rem)',
                fontWeight: 700,
                lineHeight: 1.08,
                marginBottom: 14,
              }}
            >
              Your Interface. <span className="text-gradient">Your Intent.</span> Your Experience.
            </h1>

            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.08rem, 1.8vw, 1.32rem)',
                fontWeight: 600,
                color: 'var(--cyan)',
                marginBottom: 16,
              }}
            >
              Interfaces That Reconfigure Around User Intent
            </p>

            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1.01rem',
                lineHeight: 1.72,
                marginBottom: 26,
                maxWidth: 560,
              }}
            >
              Traditional web applications lock every user into the same static layout.{' '}
              <strong style={{ color: 'var(--text-primary)' }}>WebMorph</strong> understands your
              objective in real time, selects and ranks high-value components from an approved
              registry, and restructures navigation, density, and actions around your workflow.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 28 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={onLiveDemo}
                style={{ padding: '13px 24px', fontSize: '0.96rem' }}
              >
                <Sparkles size={17} />
                Live Demo
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={onExploreWebMorph}
                style={{ padding: '13px 22px', fontSize: '0.96rem' }}
              >
                <Compass size={16} />
                Explore WebMorph
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Cpu size={16} className="text-cyan" />
                <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Express + SQLite Intent Engine
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Layers size={16} className="text-orange" />
                <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Approved Component Registry
                </span>
              </div>
            </div>
          </div>

          <div className="col-span-6">
            <div
              className="cyber-card-static"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              style={{
                padding: 22,
                borderColor: 'rgba(34, 211, 238, 0.34)',
                background: 'linear-gradient(165deg, rgba(11, 18, 32, 0.96), rgba(6, 10, 18, 0.95))',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  marginBottom: 14,
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="live-dot-cyan" />
                  <span className="mono" style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                    INTERACTIVE MORPH PREVIEW
                  </span>
                </div>
                <span className="badge badge-orange">{current.tag}</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                {HERO_MODES.map((mode, idx) => {
                  const active = idx === previewIdx;
                  const Icon =
                    mode.id === 'failed_transactions'
                      ? CreditCard
                      : mode.id === 'system_health'
                      ? Activity
                      : FileBarChart2;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setPreviewIdx(idx)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '6px 11px',
                        borderRadius: 9,
                        fontSize: '0.77rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        border: active
                          ? '1px solid rgba(34, 211, 238, 0.65)'
                          : '1px solid rgba(148, 163, 184, 0.18)',
                        background: active ? 'rgba(34, 211, 238, 0.14)' : 'rgba(15, 23, 42, 0.7)',
                        color: active ? '#ffffff' : '#94a3b8',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <Icon size={13} />
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              <div
                key={current.id}
                className="animate-morph"
                style={{
                  background: 'rgba(4, 7, 13, 0.85)',
                  border: '1px solid rgba(56, 189, 248, 0.2)',
                  borderRadius: 14,
                  padding: 16,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div className="morph-scan-bar" />

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    paddingBottom: 12,
                    marginBottom: 14,
                    borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {current.nav.map((tab, i) => (
                      <span
                        key={tab}
                        className="mono"
                        style={{
                          fontSize: '0.7rem',
                          padding: '4px 8px',
                          borderRadius: 6,
                          background: i === 0 ? 'rgba(34, 211, 238, 0.18)' : 'rgba(30, 41, 59, 0.65)',
                          color: i === 0 ? '#22d3ee' : '#94a3b8',
                          border: i === 0 ? '1px solid rgba(34, 211, 238, 0.4)' : '1px solid transparent',
                        }}
                      >
                        {tab}
                      </span>
                    ))}
                  </div>
                  <span className="mono" style={{ fontSize: '0.68rem', color: '#fb923c' }}>
                    Registry Verified
                  </span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
                    gap: 10,
                  }}
                >
                  {current.blocks.map((block) => {
                    const style = TONE_STYLES[block.tone];
                    const spanNum = Number(block.span.replace('col-', ''));
                    return (
                      <div
                        key={block.title}
                        style={{
                          gridColumn: `span ${spanNum}`,
                          minHeight: block.height,
                          background: style.bg,
                          border: `1px solid ${style.border}`,
                          borderRadius: 10,
                          padding: '10px 12px',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#f8fafc' }}>
                            {block.title}
                          </span>
                          <span className="mono" style={{ fontSize: '0.66rem', color: style.text }}>
                            {block.role}
                          </span>
                        </div>
                        <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                          <span style={{ height: 5, width: '55%', borderRadius: 99, background: style.border }} />
                          <span style={{ height: 5, width: '25%', borderRadius: 99, background: 'rgba(148, 163, 184, 0.22)' }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 14,
                  gap: 12,
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                  Click any mode or open it directly in Live Workspace.
                </span>
                <button
                  type="button"
                  className="btn btn-orange btn-sm"
                  onClick={() => onLaunchIntent(current.id)}
                >
                  <AlertTriangle size={13} />
                  Open in Live Workspace
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
