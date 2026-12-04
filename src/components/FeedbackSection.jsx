import React, { useState } from 'react';
import {
  ThumbsUp,
  ThumbsDown,
  Send,
  RotateCcw,
  Sliders,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { SAMPLE_TASKS } from '../utils/intentEngine';

export default function FeedbackSection({
  activeBlueprint,
  adaptations,
  feedbackLog,
  onFeedbackVote,
  onFeedbackMessage,
  onToggleAdaptation,
  onSwitchTask,
  onReset,
}) {
  const [message, setMessage] = useState('');
  const [lastVote, setLastVote] = useState(null); // 'helpful' | 'not_helpful' | null

  const handleVote = (vote) => {
    setLastVote(vote);
    onFeedbackVote(vote);
  };

  const handleSubmitMsg = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    onFeedbackMessage(message.trim());
    setMessage('');
  };

  return (
    <section id="feedback" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-label">
            <span className="section-label-dot" />
            07 // USER FEEDBACK & ADAPTATION
          </div>
          <h2 className="section-title">
            Closed-Loop <span className="text-cyan">Adaptation</span> From User Feedback
          </h2>
          <p className="section-subtitle">
            Rate the transformed dashboard below or leave feedback. WebMorph immediately adjusts
            layout density and action-control placement inside the live demonstration above.
          </p>
        </div>

        <div className="grid-12" style={{ gap: 22 }}>
          {/* Left: Feedback Controls & Real-time Adaptation */}
          <div className="col-span-7 cyber-card-static" style={{ padding: 24 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10,
                marginBottom: 18,
              }}
            >
              <div>
                <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  EVALUATING ACTIVE LAYOUT
                </div>
                <h3 style={{ fontSize: '1.22rem', marginTop: 2 }}>
                  {activeBlueprint.shortLabel}{' '}
                  <span style={{ color: 'var(--cyan)', fontSize: '0.95rem', fontWeight: 500 }}>
                    ({activeBlueprint.layoutName})
                  </span>
                </h3>
              </div>

              <button type="button" className="btn btn-secondary btn-sm" onClick={onReset}>
                <RotateCcw size={14} />
                Reset Dashboard
              </button>
            </div>

            {/* Helpful / Not Helpful Buttons */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: 10 }}>
                Did this reconfigured interface match your current workflow?
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button
                  type="button"
                  onClick={() => handleVote('helpful')}
                  className={`btn ${lastVote === 'helpful' ? 'btn-primary' : 'btn-secondary'}`}
                >
                  <ThumbsUp size={16} />
                  Helpful
                </button>
                <button
                  type="button"
                  onClick={() => handleVote('not_helpful')}
                  className={`btn ${lastVote === 'not_helpful' ? 'btn-orange' : 'btn-secondary'}`}
                >
                  <ThumbsDown size={16} />
                  Not Helpful
                </button>
              </div>
            </div>

            {/* Adaptive Response Panel */}
            {lastVote === 'helpful' && (
              <div
                className="animate-morph"
                style={{
                  padding: 15,
                  borderRadius: 12,
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  marginBottom: 20,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <CheckCircle2 size={18} style={{ color: '#34d399', flexShrink: 0 }} />
                <div style={{ fontSize: '0.88rem', color: '#d1fae5' }}>
                  Positive signal recorded! WebMorph reinforced the{' '}
                  <strong>{activeBlueprint.shortLabel}</strong> priority weights (+
                  {adaptations.confidenceBoost}% intent confidence boost applied in demo).
                </div>
              </div>
            )}

            {lastVote === 'not_helpful' && (
              <div
                className="animate-morph"
                style={{
                  padding: 16,
                  borderRadius: 12,
                  background: 'rgba(249, 115, 22, 0.1)',
                  border: '1px solid rgba(249, 115, 22, 0.42)',
                  marginBottom: 20,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <Sliders size={16} className="text-orange" />
                  <strong style={{ fontSize: '0.93rem' }}>
                    Adaptation Triggered — Refine the Demo Layout Now:
                  </strong>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
                  <button
                    type="button"
                    onClick={() => onToggleAdaptation('compactMode')}
                    className={`btn btn-sm ${adaptations.compactMode ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {adaptations.compactMode ? 'Compact Density: ON' : 'Switch to Compact Density'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleAdaptation('actionFirst')}
                    className={`btn btn-sm ${adaptations.actionFirst ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {adaptations.actionFirst
                      ? 'Action Controls First: ON'
                      : 'Prioritize Action Controls at Top'}
                  </button>
                  <a href="#demo" className="btn btn-orange btn-sm">
                    View Adapted Demo
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            )}

            {/* Direct Live Adaptation Toggles */}
            <div
              style={{
                padding: 14,
                borderRadius: 12,
                background: 'rgba(6, 10, 18, 0.78)',
                border: '1px solid rgba(56, 189, 248, 0.2)',
                marginBottom: 20,
              }}
            >
              <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--cyan)', marginBottom: 10 }}>
                LIVE INTERFACE ADAPTATION CONTROLS
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button
                  type="button"
                  onClick={() => onToggleAdaptation('compactMode')}
                  className={`btn btn-sm ${adaptations.compactMode ? 'btn-primary' : 'btn-secondary'}`}
                >
                  Compact Density: {adaptations.compactMode ? 'Enabled' : 'Disabled'}
                </button>
                <button
                  type="button"
                  onClick={() => onToggleAdaptation('actionFirst')}
                  className={`btn btn-sm ${adaptations.actionFirst ? 'btn-primary' : 'btn-secondary'}`}
                >
                  Action-First Ordering: {adaptations.actionFirst ? 'Enabled' : 'Disabled'}
                </button>
              </div>
            </div>

            {/* Simple Feedback Message Form */}
            <form onSubmit={handleSubmitMsg}>
              <label
                htmlFor="feedback-msg"
                style={{ display: 'block', fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 8 }}
              >
                Leave a feedback note for the adaptive engine:
              </label>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <input
                  id="feedback-msg"
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder='e.g. "Show retry actions higher" or "Great executive layout"'
                  className="cyber-input"
                  style={{ flex: '1 1 240px' }}
                />
                <button type="submit" className="btn btn-primary">
                  <Send size={15} />
                  Send Feedback
                </button>
              </div>
            </form>
          </div>

          {/* Right: Switch Between Tasks + Adaptation Log */}
          <div className="col-span-5" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="cyber-card-static" style={{ padding: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <Sparkles size={17} className="text-cyan" />
                <h4 style={{ fontSize: '1.05rem' }}>Quick Task Switcher</h4>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {SAMPLE_TASKS.map((t) => {
                  const active = activeBlueprint.id === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onSwitchTask(t.prompt)}
                      className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
                      style={{ justifyContent: 'space-between', width: '100%' }}
                    >
                      <span>{t.prompt}</span>
                      <ArrowUpRight size={14} />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="cyber-card-static" style={{ padding: 22, flex: 1 }}>
              <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--orange-soft)', marginBottom: 10 }}>
                ADAPTATION & FEEDBACK LOG
              </div>
              {feedbackLog.length === 0 ? (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  No feedback signals logged yet. Click Helpful / Not Helpful or submit a message to
                  see real-time adaptation events.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 200, overflowY: 'auto' }}>
                  {feedbackLog.map((entry) => (
                    <div
                      key={entry.id}
                      style={{
                        padding: '9px 11px',
                        borderRadius: 9,
                        background: 'rgba(6, 10, 18, 0.85)',
                        borderLeft: `3px solid ${entry.tone === 'orange' ? 'var(--orange)' : 'var(--cyan)'}`,
                        fontSize: '0.81rem',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                        <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--cyan)' }}>
                          {entry.intent}
                        </span>
                        <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                          {entry.time}
                        </span>
                      </div>
                      <div style={{ color: 'var(--text-secondary)' }}>{entry.text}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
