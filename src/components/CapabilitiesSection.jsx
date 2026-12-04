import React from 'react';
import {
  BrainCircuit,
  LayoutTemplate,
  ListOrdered,
  Compass,
  RefreshCw,
  MessageSquareHeart,
} from 'lucide-react';
import { CAPABILITIES_DATA } from '../data/demoData';

const CAP_ICONS = {
  intent: BrainCircuit,
  generation: LayoutTemplate,
  prioritization: ListOrdered,
  navigation: Compass,
  realtime: RefreshCw,
  feedback: MessageSquareHeart,
};

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-label">
            <span className="section-label-dot" />
            06 // EXPECTED OUTPUT & CAPABILITIES
          </div>
          <h2 className="section-title">
            Six Core Capabilities of <span className="text-cyan">WebMorph</span>
          </h2>
          <p className="section-subtitle">
            Together, these six subsystems form a closed-loop adaptive interface architecture—from
            natural-language intent parsing to feedback-driven layout refinement.
          </p>
        </div>

        <div className="grid-3" style={{ gap: 20 }}>
          {CAPABILITIES_DATA.map((cap) => {
            const Icon = CAP_ICONS[cap.id] || BrainCircuit;
            return (
              <div key={cap.id} className="cyber-card" style={{ padding: 24 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 13,
                      display: 'grid',
                      placeItems: 'center',
                      background: 'linear-gradient(135deg, rgba(34, 211, 238, 0.18), rgba(59, 130, 246, 0.2))',
                      border: '1px solid rgba(34, 211, 238, 0.42)',
                    }}
                  >
                    <Icon size={21} className="text-cyan" />
                  </div>
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      color: 'var(--orange-soft)',
                    }}
                  >
                    CAPABILITY // {cap.number}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.16rem', fontWeight: 700, marginBottom: 10 }}>
                  {cap.title}
                </h3>

                <p style={{ fontSize: '0.91rem', color: 'var(--text-secondary)', lineHeight: 1.62 }}>
                  {cap.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
