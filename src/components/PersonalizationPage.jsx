import React, { useState } from 'react';
import {
  Sliders,
  Pin,
  BookmarkPlus,
  RotateCcw,
  Sun,
  Moon,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { getPinnableComponents } from '../registry/componentRegistry';
import FeedbackSection from './FeedbackSection';

const LAYOUT_CHOICES = [
  { id: 'OVERVIEW', label: 'Default Neutral Overview' },
  { id: 'TRANSACTIONS', label: 'Transaction Investigation (Forensic Split-Pane)' },
  { id: 'SYSTEM_HEALTH', label: 'System Health Monitoring (Live Telemetry Grid)' },
  { id: 'PERFORMANCE_REPORT', label: 'Performance Reporting (Executive Studio)' },
  { id: 'URGENT_ISSUES', label: 'Urgent Issue Management (Incident War-Room)' },
  { id: 'ACTIVITY_ANALYSIS', label: 'Activity & Anomaly Analysis (Stream + Radar)' },
];

export default function PersonalizationPage({
  activeBlueprint,
  preferredLayout,
  adaptations,
  pinnedComponents,
  savedConfigurations,
  theme,
  feedbackLog,
  onSelectPreferredLayout,
  onToggleAdaptation,
  onToggleTheme,
  onTogglePinComponent,
  onSaveConfiguration,
  onApplySavedConfiguration,
  onFeedbackVote,
  onFeedbackMessage,
  onSwitchTask,
  onReset,
}) {
  const [configName, setConfigName] = useState('');
  const [saveNotice, setSaveNotice] = useState('');
  const pinnable = getPinnableComponents();

  const handleSave = async (e) => {
    e.preventDefault();
    if (!configName.trim()) return;
    await onSaveConfiguration(configName.trim());
    setSaveNotice(`Saved "${configName.trim()}" to SQLite.`);
    setConfigName('');
    setTimeout(() => setSaveNotice(''), 3500);
  };

  return (
    <div>
      <section className="section" style={{ paddingTop: 48, paddingBottom: 32 }}>
        <div className="container">
          <div className="section-header">
            <div className="section-label">
              <span className="section-label-dot" />
              INTELLIGENT PERSONALIZATION
            </div>
            <h2 className="section-title">
              Customize Preferences, <span className="text-cyan">Pinned Modules</span> & Presets
            </h2>
            <p className="section-subtitle">
              All personalization uses transparent, deterministic rule-based weights stored in
              SQLite—no black-box ML claims. Changes immediately shape future workspace transforms.
            </p>
          </div>

          <div className="grid-12" style={{ gap: 22 }}>
            {/* Left: Layout & Display Settings */}
            <div className="col-span-6 cyber-card-static" style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <Sliders size={18} className="text-cyan" />
                <h3 style={{ fontSize: '1.14rem' }}>Layout & Display Preferences</h3>
              </div>

              <div style={{ marginBottom: 18 }}>
                <label
                  htmlFor="preferred-layout-select"
                  className="mono"
                  style={{ display: 'block', fontSize: '0.73rem', color: 'var(--text-muted)', marginBottom: 6 }}
                >
                  PREFERRED DEFAULT LAYOUT
                </label>
                <select
                  id="preferred-layout-select"
                  value={preferredLayout}
                  onChange={(e) => onSelectPreferredLayout(e.target.value)}
                  className="cyber-input"
                >
                  {LAYOUT_CHOICES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 10, background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>View Density</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Switch between spacious Detailed View and tight Compact View
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`btn btn-sm ${adaptations.compactMode ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => onToggleAdaptation('compactMode')}
                  >
                    {adaptations.compactMode ? 'Compact View' : 'Detailed View'}
                  </button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 10, background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Action-First Ordering</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Promote remediation & export buttons to P0 top slots
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`btn btn-sm ${adaptations.actionFirst ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => onToggleAdaptation('actionFirst')}
                  >
                    {adaptations.actionFirst ? 'Enabled' : 'Standard'}
                  </button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 10, background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Color Theme</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Toggle dark futuristic default or high-clarity light mode
                    </div>
                  </div>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={onToggleTheme}>
                    {theme === 'dark' ? <Moon size={14} /> : <Sun size={14} />}
                    {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                  </button>
                </div>
              </div>

              <div
                style={{
                  padding: 13,
                  borderRadius: 10,
                  background: 'rgba(34, 211, 238, 0.08)',
                  border: '1px solid rgba(34, 211, 238, 0.25)',
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <Info size={16} className="text-cyan" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  Transparent Rule-Based Personalization: Helpful ratings boost confidence scores (+2
                  per vote up to +8); Compact/Action-First settings & Pinned Components directly
                  override component ordering in the backend configuration builder.
                </span>
              </div>
            </div>

            {/* Right: Pin Components + Save Named Configuration */}
            <div className="col-span-6" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="cyber-card-static" style={{ padding: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Pin size={17} className="text-orange" />
                    <h3 style={{ fontSize: '1.1rem' }}>Pin Frequently Used Components</h3>
                  </div>
                  <span className="badge badge-orange">{pinnedComponents.length} pinned</span>
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: 12 }}>
                  Pinned components are promoted to P0 priority whenever their supported workspace transforms.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 8, maxHeight: 200, overflowY: 'auto' }}>
                  {pinnable.map((comp) => {
                    const isPinned = pinnedComponents.includes(comp.componentId);
                    return (
                      <button
                        key={comp.componentId}
                        type="button"
                        onClick={() => onTogglePinComponent(comp.componentId)}
                        className={`btn btn-sm ${isPinned ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ justifyContent: 'space-between', textAlign: 'left' }}
                      >
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {comp.componentName}
                        </span>
                        <Pin size={12} />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="cyber-card-static" style={{ padding: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <BookmarkPlus size={18} className="text-cyan" />
                  <h3 style={{ fontSize: '1.1rem' }}>Save & Restore Configurations</h3>
                </div>

                <form onSubmit={handleSave} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                  <input
                    type="text"
                    value={configName}
                    onChange={(e) => setConfigName(e.target.value)}
                    placeholder={`Save current (${activeBlueprint.shortLabel}) as preset...`}
                    className="cyber-input"
                    style={{ flex: '1 1 200px', padding: '9px 12px' }}
                  />
                  <button type="submit" className="btn btn-primary btn-sm">
                    Save Configuration
                  </button>
                </form>

                {saveNotice && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: '#34d399', marginBottom: 10 }}>
                    <CheckCircle2 size={14} />
                    <span>{saveNotice}</span>
                  </div>
                )}

                {savedConfigurations.length === 0 ? (
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    No saved configurations yet. Save your active layout above to restore it anytime.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 170, overflowY: 'auto' }}>
                    {savedConfigurations.map((cfg) => (
                      <div
                        key={cfg.id}
                        style={{
                          padding: '9px 12px',
                          borderRadius: 10,
                          background: 'rgba(6, 10, 18, 0.72)',
                          border: '1px solid rgba(56, 189, 248, 0.2)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 10,
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{cfg.name}</div>
                          <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--cyan)' }}>
                            {cfg.intent} • {cfg.isCompact ? 'Compact' : 'Detailed'}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn btn-orange btn-sm"
                          onClick={() => onApplySavedConfiguration(cfg)}
                        >
                          <RotateCcw size={12} />
                          Restore
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reuse Interactive Feedback & Adaptation Panel */}
      <FeedbackSection
        activeBlueprint={activeBlueprint}
        adaptations={adaptations}
        feedbackLog={feedbackLog}
        onFeedbackVote={onFeedbackVote}
        onFeedbackMessage={onFeedbackMessage}
        onToggleAdaptation={onToggleAdaptation}
        onSwitchTask={onSwitchTask}
        onReset={onReset}
      />
    </div>
  );
}
