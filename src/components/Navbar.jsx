import React, { useState } from 'react';
import {
  Sparkles,
  Menu,
  X,
  Sun,
  Moon,
  User,
  PlayCircle,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'workspace', label: 'Live Workspace' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'history', label: 'Activity History' },
  { id: 'personalization', label: 'Personalization' },
  { id: 'about', label: 'About WebMorph' },
];

export default function Navbar({
  activePage,
  activeBlueprint,
  backendStatus,
  theme,
  onToggleTheme,
  onNavigatePage,
  onStartDemoMode,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    setMobileOpen(false);
    onNavigatePage(id);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="#home"
          className="brand-link"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="2.5" y="2.5" width="8" height="8" rx="2" stroke="#22d3ee" strokeWidth="2" />
              <rect x="13.5" y="2.5" width="8" height="5" rx="1.5" stroke="#3b82f6" strokeWidth="2" />
              <rect x="2.5" y="13.5" width="8" height="8" rx="2" stroke="#f97316" strokeWidth="2" />
              <rect x="13.5" y="10.5" width="8" height="11" rx="2" stroke="#22d3ee" strokeWidth="2" />
            </svg>
          </span>
          <span>
            Web<span className="text-cyan">Morph</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`nav-btn ${activePage === item.id ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <div
            className={`badge ${backendStatus === 'connected' ? 'badge-emerald' : 'badge-amber'} navbar-intent-pill`}
            title={`System Status: ${backendStatus === 'connected' ? 'API & SQLite Online' : 'Fallback Mode'}`}
          >
            <span className={backendStatus === 'connected' ? 'live-dot' : 'live-dot-cyan'} />
            <span>{backendStatus === 'connected' ? 'SQLite Online' : 'Local Mode'}</span>
          </div>

          <div
            className="badge badge-blue navbar-intent-pill"
            title={`Demo User Profile • Active Intent: ${activeBlueprint.shortLabel}`}
          >
            <User size={12} />
            <span>Demo Operator</span>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            style={{ padding: '7px 9px' }}
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={onStartDemoMode}
          >
            <PlayCircle size={14} />
            Demo Mode
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          style={{
            borderTop: '1px solid rgba(56, 189, 248, 0.16)',
            background: 'var(--bg-primary)',
            padding: '12px 20px 18px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`nav-btn ${activePage === item.id ? 'active' : ''}`}
                style={{ textAlign: 'left', padding: '10px 12px' }}
              >
                {item.label}
              </button>
            ))}
            <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <Sparkles size={14} className="text-cyan" />
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Active Intent: <strong className="text-cyan">{activeBlueprint.shortLabel}</strong>
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
