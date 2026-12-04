import React, { useState } from 'react';
import {
  ArrowRight,
  Columns,
  Layers,
  Navigation,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { SAMPLE_TASKS, getBlueprintById } from '../utils/intentEngine';

export default function TransformationSection({ activeBlueprint, onLaunchIntent }) {
  const [compareIntentId, setCompareIntentId] = useState(
    activeBlueprint.id !== 'overview' ? activeBlueprint.id : 'failed_transactions'
  );
  const [showAfterOnly, setShowAfterOnly] = useState(false);

  const selectedBlueprint = getBlueprintById(
    activeBlueprint.id !== 'overview' ? activeBlueprint.id : compareIntentId
  );

  const handlePickMode = (id) => {
    setCompareIntentId(id);
    onLaunchIntent(id, false);
  };

  return (
    <section id="transformation" className="section">
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 16,
            marginBottom: 34,
          }}
        >
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="section-label">
              <span className="section-label-dot" />
              05 // DYNAMIC INTERFACE TRANSFORMATION
            </div>
            <h2 className="section-title">
              Before & After: <span className="text-cyan">How One Dashboard Morphs</span>
            </h2>
            <p className="section-subtitle">
              Inspect how WebMorph takes the exact same underlying telemetry modules and re-orders
              priority tiers, grid geometry, and context-aware navigation per detected intent.
            </p>
          </div>

          {/* Live Status Indicator showing detected user intent */}
          <div
            className="cyber-card-static"
            style={{
              padding: '10px 16px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              borderColor: 'rgba(34, 211, 238, 0.4)',
            }}
          >
            <span className="live-dot-cyan" />
            <div>
              <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                DETECTED USER INTENT
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--cyan)' }}>
                {activeBlueprint.shortLabel}
              </div>
            </div>
          </div>
        </div>

        {/* Mode Switcher Tabs for Animated Layout Transition */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 20,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {SAMPLE_TASKS.map((t) => {
              const isSelected = selectedBlueprint.id === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handlePickMode(t.id)}
                  className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {t.shortLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="btn btn-orange btn-sm"
            onClick={() => setShowAfterOnly((prev) => !prev)}
          >
            <Columns size={14} />
            {showAfterOnly ? 'Show Side-by-Side Comparison' : 'Focus Morphed Layout'}
          </button>
        </div>

        {/* Before and After Animated Comparison */}
        <div className={showAfterOnly ? 'grid-12' : 'grid-2'} style={{ gap: 20, marginBottom: 22 }}>
          {!showAfterOnly && (
            <div
              className="cyber-card-static"
              style={{
                padding: 22,
                borderColor: 'rgba(148, 163, 184, 0.25)',
                background: 'rgba(9, 13, 22, 0.85)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span className="badge" style={{ background: 'rgba(148,163,184,0.12)', color: 'var(--text-muted)', border: '1px solid rgba(148,163,184,0.25)' }}>
                  BEFORE // STATIC LAYOUT
                </span>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Fixed Priority & Nav
                </span>
              </div>

              {/* Static Nav */}
              <div
                style={{
                  display: 'flex',
                  gap: 6,
                  flexWrap: 'wrap',
                  padding: 10,
                  borderRadius: 9,
                  background: 'rgba(15, 23, 42, 0.7)',
                  marginBottom: 14,
                }}
              >
                {['Home', 'Payments', 'Servers', 'Reports', 'Users', 'Settings'].map((link) => (
                  <span
                    key={link}
                    className="mono"
                    style={{
                      fontSize: '0.71rem',
                      padding: '4px 8px',
                      borderRadius: 6,
                      background: 'rgba(30, 41, 59, 0.7)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {link}
                  </span>
                ))}
              </div>

              {/* Static Equal Grid */}
              <div className="grid-2" style={{ gap: 10 }}>
                {['Generic KPIs', 'Activity Feed', 'System CPU', 'Monthly Chart', 'Invoices', 'Alerts'].map(
                  (box) => (
                    <div
                      key={box}
                      style={{
                        padding: 14,
                        borderRadius: 10,
                        background: 'rgba(15, 23, 42, 0.5)',
                        border: '1px dashed rgba(148, 163, 184, 0.24)',
                        fontSize: '0.82rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {box} (Equal Weight)
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          {/* AFTER // Morphed Layout */}
          <div
            key={selectedBlueprint.id}
            className={`${showAfterOnly ? 'col-span-12' : ''} cyber-card-static animate-morph`}
            style={{
              padding: 22,
              borderColor: 'rgba(34, 211, 238, 0.45)',
              background: 'linear-gradient(155deg, rgba(12, 22, 40, 0.94), rgba(6, 11, 20, 0.95))',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div className="morph-scan-bar" />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
              <span className="badge badge-cyan">
                <Sparkles size={12} />
                AFTER // {selectedBlueprint.layoutName.toUpperCase()}
              </span>
              <span className="badge badge-orange">{selectedBlueprint.density}</span>
            </div>

            {/* Context-Aware Nav */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                flexWrap: 'wrap',
                padding: 10,
                borderRadius: 9,
                background: 'rgba(34, 211, 238, 0.08)',
                border: '1px solid rgba(34, 211, 238, 0.25)',
                marginBottom: 14,
              }}
            >
              <Navigation size={13} className="text-cyan" />
              {selectedBlueprint.navTabs.map((tab, i) => (
                <span
                  key={tab.id}
                  className="mono"
                  style={{
                    fontSize: '0.72rem',
                    padding: '4px 9px',
                    borderRadius: 6,
                    background: i === 0 ? 'rgba(34, 211, 238, 0.22)' : 'rgba(15, 23, 42, 0.85)',
                    color: i === 0 ? '#fff' : 'var(--cyan)',
                    border: '1px solid rgba(34, 211, 238, 0.3)',
                  }}
                >
                  {tab.label}
                </span>
              ))}
            </div>

            {/* Dynamic Prioritized Modules */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {selectedBlueprint.priorities.map((p) => {
                const isHidden = p.tier === 'Hidden';
                const isP0 = p.tier.startsWith('P0') || p.tier.startsWith('P1');
                return (
                  <div
                    key={p.component}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 13px',
                      borderRadius: 10,
                      background: isHidden
                        ? 'rgba(15, 23, 42, 0.35)'
                        : isP0
                        ? 'rgba(34, 211, 238, 0.12)'
                        : 'rgba(59, 130, 246, 0.1)',
                      border: `1px solid ${
                        isHidden
                          ? 'rgba(148, 163, 184, 0.14)'
                          : isP0
                          ? 'rgba(34, 211, 238, 0.42)'
                          : 'rgba(59, 130, 246, 0.3)'
                      }`,
                      opacity: isHidden ? 0.55 : 1,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem', color: isHidden ? 'var(--text-muted)' : '#fff' }}>
                        {p.component}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{p.reason}</div>
                    </div>
                    <span
                      className={`badge ${
                        isHidden ? '' : p.tier.startsWith('P0') ? 'badge-rose' : isP0 ? 'badge-cyan' : 'badge-blue'
                      }`}
                      style={isHidden ? { color: 'var(--text-muted)', border: '1px solid rgba(148,163,184,0.2)' } : undefined}
                    >
                      {p.tier}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div
          className="cyber-card-static"
          style={{
            padding: '16px 22px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <CheckCircle2 size={18} className="text-cyan" />
            <span style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              Want to interact with this exact <strong className="text-cyan">{selectedBlueprint.shortLabel}</strong>{' '}
              arrangement with live charts and controls?
            </span>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onLaunchIntent(selectedBlueprint.id, true)}
          >
            <Layers size={14} />
            Open in Interactive Demo
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
