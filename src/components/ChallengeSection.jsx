import React, { useState } from 'react';
import {
  ArrowUpDown,
  LayoutGrid,
  Navigation,
  Workflow,
  Sliders,
  Gauge,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { CHALLENGE_DIMENSIONS } from '../data/demoData';

const DIMENSION_ICONS = {
  hierarchy: ArrowUpDown,
  arrangement: LayoutGrid,
  navigation: Navigation,
  sequence: Workflow,
  density: Gauge,
  controls: Sliders,
};

export default function ChallengeSection() {
  const [activeId, setActiveId] = useState(CHALLENGE_DIMENSIONS[0].id);
  const [viewMode, setViewMode] = useState('morph'); // 'responsive' | 'morph'

  const activeDim =
    CHALLENGE_DIMENSIONS.find((d) => d.id === activeId) || CHALLENGE_DIMENSIONS[0];

  return (
    <section id="challenge" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-label">
            <span className="section-label-dot" />
            03 // THE CHALLENGE
          </div>
          <h2 className="section-title">
            Beyond Responsive CSS: <span className="text-cyan">Structural Intent Morphing</span>
          </h2>
          <p className="section-subtitle">
            WebMorph does not merely shrink or stack components to fit a screen width. It
            reconstructs the entire interface around the user&apos;s current objective across six
            architectural dimensions.
          </p>
        </div>

        <div className="grid-12" style={{ alignItems: 'stretch', gap: 22 }}>
          {/* Left 6 Dimension Selectors */}
          <div className="col-span-6">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 14 }}>
              {CHALLENGE_DIMENSIONS.map((dim) => {
                const Icon = DIMENSION_ICONS[dim.id];
                const isActive = dim.id === activeId;
                return (
                  <button
                    key={dim.id}
                    type="button"
                    onClick={() => setActiveId(dim.id)}
                    className="cyber-card"
                    style={{
                      textAlign: 'left',
                      padding: 18,
                      cursor: 'pointer',
                      borderColor: isActive ? 'var(--cyan)' : undefined,
                      background: isActive ? 'rgba(18, 32, 54, 0.96)' : undefined,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 9,
                          display: 'grid',
                          placeItems: 'center',
                          background: isActive
                            ? 'rgba(34, 211, 238, 0.2)'
                            : 'rgba(56, 189, 248, 0.1)',
                          border: `1px solid ${
                            isActive ? 'rgba(34, 211, 238, 0.55)' : 'rgba(56, 189, 248, 0.25)'
                          }`,
                        }}
                      >
                        <Icon size={17} className="text-cyan" />
                      </div>
                      <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{dim.title}</h3>
                    </div>

                    <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                      {dim.morphBehavior}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Interactive Blueprint Comparison */}
          <div className="col-span-6">
            <div
              className="cyber-card-static"
              style={{
                padding: 24,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderColor: 'rgba(56, 189, 248, 0.3)',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    flexWrap: 'wrap',
                    marginBottom: 18,
                  }}
                >
                  <div>
                    <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--orange-soft)' }}>
                      INTERACTIVE DIMENSION INSPECTOR
                    </span>
                    <h3 style={{ fontSize: '1.3rem', marginTop: 3 }}>{activeDim.title}</h3>
                  </div>

                  <div
                    style={{
                      display: 'inline-flex',
                      background: 'rgba(6, 10, 18, 0.9)',
                      border: '1px solid rgba(56, 189, 248, 0.24)',
                      borderRadius: 10,
                      padding: 4,
                      gap: 4,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('responsive')}
                      style={{
                        border: 'none',
                        padding: '6px 12px',
                        borderRadius: 7,
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        background:
                          viewMode === 'responsive' ? 'rgba(244, 63, 94, 0.2)' : 'transparent',
                        color: viewMode === 'responsive' ? '#fda4af' : 'var(--text-muted)',
                      }}
                    >
                      Merely Responsive
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('morph')}
                      style={{
                        border: 'none',
                        padding: '6px 12px',
                        borderRadius: 7,
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        background:
                          viewMode === 'morph' ? 'rgba(34, 211, 238, 0.2)' : 'transparent',
                        color: viewMode === 'morph' ? 'var(--cyan)' : 'var(--text-muted)',
                      }}
                    >
                      WebMorph Engine
                    </button>
                  </div>
                </div>

                {/* Comparison Visual Box */}
                <div
                  key={`${activeDim.id}-${viewMode}`}
                  className="animate-morph"
                  style={{
                    background: 'rgba(5, 8, 15, 0.88)',
                    border: `1px solid ${
                      viewMode === 'morph' ? 'rgba(34, 211, 238, 0.42)' : 'rgba(244, 63, 94, 0.35)'
                    }`,
                    borderRadius: 14,
                    padding: 18,
                    marginBottom: 18,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    {viewMode === 'morph' ? (
                      <CheckCircle2 size={18} className="text-cyan" />
                    ) : (
                      <XCircle size={18} style={{ color: '#fb7185' }} />
                    )}
                    <span style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                      {viewMode === 'morph'
                        ? 'WebMorph Intent-Driven Restructuring'
                        : 'Static Responsive Resizing Only'}
                    </span>
                  </div>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 16 }}>
                    {viewMode === 'morph' ? activeDim.morphBehavior : activeDim.staticBehavior}
                  </p>

                  {/* Mini Structural Diagram */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: viewMode === 'morph' ? '2fr 1fr' : 'repeat(3, 1fr)',
                      gap: 10,
                    }}
                  >
                    {viewMode === 'morph' ? (
                      <>
                        <div
                          style={{
                            padding: 12,
                            borderRadius: 10,
                            background: 'rgba(34, 211, 238, 0.12)',
                            border: '1px solid rgba(34, 211, 238, 0.4)',
                          }}
                        >
                          <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--cyan)' }}>
                            P1 ELEVATED
                          </div>
                          <div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: 4 }}>
                            {activeDim.exampleAfter}
                          </div>
                        </div>
                        <div
                          style={{
                            padding: 12,
                            borderRadius: 10,
                            background: 'rgba(249, 115, 22, 0.12)',
                            border: '1px solid rgba(249, 115, 22, 0.38)',
                          }}
                        >
                          <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--orange-soft)' }}>
                            CONTEXTUAL
                          </div>
                          <div style={{ fontSize: '0.8rem', marginTop: 4, color: 'var(--text-secondary)' }}>
                            Noise hidden; workflow aligned
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div
                          style={{
                            padding: 10,
                            borderRadius: 8,
                            background: 'rgba(30, 41, 59, 0.5)',
                            border: '1px solid rgba(148, 163, 184, 0.2)',
                          }}
                        >
                          <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                            FIXED SLOT 1
                          </div>
                          <div style={{ fontSize: '0.78rem', marginTop: 4 }}>{activeDim.exampleBefore}</div>
                        </div>
                        <div
                          style={{
                            padding: 10,
                            borderRadius: 8,
                            background: 'rgba(30, 41, 59, 0.5)',
                            border: '1px solid rgba(148, 163, 184, 0.2)',
                          }}
                        >
                          <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                            FIXED SLOT 2
                          </div>
                          <div style={{ fontSize: '0.78rem', marginTop: 4 }}>Same static nav & density</div>
                        </div>
                        <div
                          style={{
                            padding: 10,
                            borderRadius: 8,
                            background: 'rgba(30, 41, 59, 0.5)',
                            border: '1px solid rgba(148, 163, 184, 0.2)',
                          }}
                        >
                          <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                            FIXED SLOT 3
                          </div>
                          <div style={{ fontSize: '0.78rem', marginTop: 4 }}>Generic disabled controls</div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: 12,
                  borderTop: '1px solid rgba(148, 163, 184, 0.12)',
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                  gap: 10,
                  flexWrap: 'wrap',
                }}
              >
                <span>
                  Selected Dimension: <strong className="text-cyan">{activeDim.title}</strong>
                </span>
                <span className="mono" style={{ color: 'var(--orange-soft)' }}>
                  06 ARCHITECTURAL AXES
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
