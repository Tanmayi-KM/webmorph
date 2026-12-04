import React from 'react';
import { Sparkles } from 'lucide-react';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'workspace', label: 'Live Workspace' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'history', label: 'Activity History' },
  { id: 'personalization', label: 'Personalization' },
  { id: 'about', label: 'About WebMorph' },
];

export default function Footer({ onNavigatePage }) {
  return (
    <footer
      style={{
        borderTop: '1px solid rgba(56, 189, 248, 0.16)',
        background: 'var(--bg-footer)',
        padding: '32px 0',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--text-strong)' }}>
            <Sparkles size={16} className="text-cyan" />
            <span>
              Web<span className="text-cyan">Morph</span>
            </span>
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>
            Your Interface. Your Intent. Your Experience. • Full-Stack Adaptive Prototype (DEMO DATA)
          </div>
        </div>

        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: '0.82rem' }}>
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigatePage(link.id)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: 0,
              }}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
