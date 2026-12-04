import React, { useState } from 'react';
import {
  Target,
  MonitorSmartphone,
  Maximize2,
  History,
  Zap,
  GitBranch,
  Accessibility,
  Lock,
  Sparkles,
} from 'lucide-react';
import { PROBLEM_FACTORS } from '../data/demoData';

const FACTOR_ICONS = {
  task: Target,
  device: MonitorSmartphone,
  space: Maximize2,
  history: History,
  urgency: Zap,
  workflow: GitBranch,
  accessibility: Accessibility,
};

export default function ProblemSection() {
  const [selectedFactor, setSelectedFactor] = useState(PROBLEM_FACTORS[0]);

  return (
    <section id="problem" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-label">
            <span className="section-label-dot" />
            02 // PROBLEM STATEMENT
          </div>
          <h2 className="section-title">
            Why <span className="text-cyan">Static Layouts</span> Fail Dynamic Users
          </h2>
          <p className="section-subtitle">
            Most modern web applications render the exact same fixed layout, widget order, and
            navigation hierarchy to every visitor. Yet the optimal interface changes dramatically
            across context, urgency, and user intent.
          </p>
        </div>

        {/* Static vs Adaptive Context Banner */}
        <div
          className="cyber-card-static"
          style={{
            padding: '20px 24px',
            marginBottom: 28,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 18,
            borderColor: 'rgba(249, 115, 22, 0.3)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, maxWidth: 680 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                display: 'grid',
                placeItems: 'center',
                background: 'rgba(249, 115, 22, 0.14)',
                border: '1px solid rgba(249, 115, 22, 0.4)',
                flexShrink: 0,
              }}
            >
              <Lock size={20} className="text-orange" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 3 }}>
                One-Size-Fits-All Interfaces Force Users to Adapt to Software
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Click any of the 7 contextual factors below to inspect how it reshapes what an ideal
                interface should prioritize.
              </div>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(34, 211, 238, 0.08)',
              border: '1px solid rgba(34, 211, 238, 0.3)',
              borderRadius: 12,
              padding: '10px 16px',
              minWidth: 240,
            }}
          >
            <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--cyan)' }}>
              ACTIVE FACTOR FOCUS // {selectedFactor.metric.toUpperCase()}
            </div>
            <div style={{ fontWeight: 600, fontSize: '0.95rem', marginTop: 2 }}>
              {selectedFactor.title}
            </div>
          </div>
        </div>

        {/* 7 Factor Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 18,
          }}
        >
          {PROBLEM_FACTORS.map((factor, index) => {
            const Icon = FACTOR_ICONS[factor.id] || Sparkles;
            const isSelected = selectedFactor.id === factor.id;
            return (
              <button
                key={factor.id}
                type="button"
                onClick={() => setSelectedFactor(factor)}
                className="cyber-card"
                style={{
                  textAlign: 'left',
                  padding: 22,
                  cursor: 'pointer',
                  borderColor: isSelected ? 'var(--cyan)' : undefined,
                  background: isSelected ? 'rgba(17, 30, 52, 0.96)' : undefined,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 14,
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 11,
                      display: 'grid',
                      placeItems: 'center',
                      background: isSelected
                        ? 'rgba(34, 211, 238, 0.2)'
                        : 'rgba(59, 130, 246, 0.14)',
                      border: `1px solid ${
                        isSelected ? 'rgba(34, 211, 238, 0.55)' : 'rgba(59, 130, 246, 0.35)'
                      }`,
                    }}
                  >
                    <Icon size={19} className={isSelected ? 'text-cyan' : 'text-secondary'} />
                  </div>
                  <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--orange-soft)' }}>
                    0{index + 1} // {factor.metric}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: 8 }}>
                  {factor.title}
                </h3>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.58 }}>
                  {factor.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
