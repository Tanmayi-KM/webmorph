import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  RotateCcw,
  Wand2,
  Cpu,
  AlertTriangle,
  Database,
  Sliders,
  Server,
  History,
  HelpCircle,
  Undo2,
  Columns,
  ThumbsUp,
  ThumbsDown,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { EXAMPLE_PROMPTS, SAMPLE_TASKS } from '../utils/intentEngine';
import { resolveApprovedDashboard } from '../registry/componentRegistry';
import DemoModeBar from './DemoModeBar';

const PROCESSING_STEPS = [
  '1. Understanding your objective.',
  '2. Detecting user intent.',
  '3. Selecting relevant components.',
  '4. Reorganizing your workspace.',
  '5. Preparing your dashboard.',
];

export default function DemoSection({
  inputText,
  onInputChange,
  detectionResult,
  activeBlueprint,
  dashboardData,
  backendStatus,
  isTransforming,
  processingStep,
  apiError,
  taskHistory,
  canRestorePrevious,
  onRestorePrevious,
  onTransform,
  onSelectSample,
  onReset,
  onFeedbackVote,
  adaptations,
  inputRef,
  demoActive,
  demoStepIdx,
  onExecuteDemoStep,
  onNextDemoStep,
  onResetDemo,
  onCloseDemo,
  whyLayoutRef,
}) {
  const [activeTab, setActiveTab] = useState('all');
  const [morphKey, setMorphKey] = useState(0);
  const [showWhyLayout, setShowWhyLayout] = useState(true);
  const [showBeforeAfter, setShowBeforeAfter] = useState(false);
  const [quickVote, setQuickVote] = useState(null);

  useEffect(() => {
    setActiveTab('all');
    setMorphKey((k) => k + 1);
    setQuickVote(null);
  }, [activeBlueprint.id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onTransform(inputText);
  };

  const ApprovedDashboard = resolveApprovedDashboard(activeBlueprint.id);
  const whyBullets =
    detectionResult?.whyThisLayout?.length > 0
      ? detectionResult.whyThisLayout
      : activeBlueprint.whyThisLayout || [];

  return (
    <section id="demo" className="section" style={{ paddingTop: 48 }}>
      <div className="container">
        <DemoModeBar
          demoActive={demoActive}
          currentStepIdx={demoStepIdx}
          onExecuteStep={onExecuteDemoStep}
          onNextStep={onNextDemoStep}
          onResetDemo={onResetDemo}
          onCloseDemo={onCloseDemo}
        />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div className="section-header" style={{ marginBottom: 0 }}>
            <div className="section-label">
              <span className="section-label-dot" />
              LIVE WORKSPACE // ADAPTIVE INTENT ENGINE
            </div>
            <h2 className="section-title">
              Intent-Driven <span className="text-cyan">Adaptive Workspace</span>
            </h2>
            <p className="section-subtitle">
              Enter your objective below or select a prompt. WebMorph classifies your intent via the
              Express API, selects approved registry components, and restructures your workspace.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <div
              className={`badge ${backendStatus === 'connected' ? 'badge-emerald' : 'badge-amber'}`}
              style={{ padding: '7px 12px' }}
            >
              <Server size={13} />
              {backendStatus === 'connected'
                ? 'BACKEND + SQLITE CONNECTED'
                : backendStatus === 'checking'
                ? 'CONNECTING TO BACKEND...'
                : 'LOCAL FALLBACK MODE'}
            </div>
            <div className="badge badge-orange" style={{ padding: '7px 14px' }}>
              <Database size={13} />
              DEMO DATA // SIMULATED TELEMETRY
            </div>
          </div>
        </div>

        {/* Intent Command Bar */}
        <div
          className="cyber-card-static"
          style={{
            padding: 24,
            marginBottom: 20,
            borderColor: 'rgba(34, 211, 238, 0.36)',
            background: 'linear-gradient(155deg, rgba(11, 18, 32, 0.96), rgba(6, 10, 18, 0.96))',
          }}
        >
          <form onSubmit={handleSubmit}>
            <label
              htmlFor="intent-input"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 8,
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  color: '#fff',
                }}
              >
                What would you like to accomplish today?
              </span>
              <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--cyan)' }}>
                {isTransforming ? 'RECONFIGURING INTERFACE...' : 'BACKEND INTENT ENGINE ACTIVE'}
              </span>
            </label>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
              <input
                ref={inputRef}
                id="intent-input"
                type="text"
                value={inputText}
                onChange={(e) => onInputChange(e.target.value)}
                placeholder='Try: "Investigate today&apos;s failed transactions" or "Investigate unusual system behaviour"...'
                className="cyber-input"
                style={{ flex: '1 1 320px' }}
              />
              <button type="submit" className="btn btn-primary" disabled={isTransforming}>
                <Wand2 size={16} />
                {isTransforming ? 'Transforming...' : 'Transform My Workspace'}
              </button>
              {canRestorePrevious && (
                <button type="button" className="btn btn-orange" onClick={onRestorePrevious}>
                  <Undo2 size={15} />
                  Restore Previous Layout
                </button>
              )}
              <button type="button" className="btn btn-secondary" onClick={onReset}>
                <RotateCcw size={15} />
                Reset Dashboard
              </button>
            </div>
          </form>

          {/* Animated 5-Step Processing Sequence */}
          {isTransforming && (
            <div
              className="animate-morph"
              style={{
                padding: 16,
                borderRadius: 12,
                background: 'rgba(5, 10, 20, 0.94)',
                border: '1px solid rgba(34, 211, 238, 0.45)',
                marginBottom: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <Loader2 size={16} className="text-cyan" />
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--cyan)', fontWeight: 700 }}>
                  ADAPTIVE RESTRUCTURING PIPELINE
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 8 }}>
                {PROCESSING_STEPS.map((label, idx) => {
                  const done = idx < processingStep;
                  const active = idx === processingStep;
                  return (
                    <div
                      key={label}
                      className="mono"
                      style={{
                        padding: '8px 10px',
                        borderRadius: 8,
                        fontSize: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 7,
                        background: active
                          ? 'rgba(34, 211, 238, 0.16)'
                          : done
                          ? 'rgba(16, 185, 129, 0.12)'
                          : 'rgba(15, 23, 42, 0.6)',
                        border: `1px solid ${
                          active
                            ? 'rgba(34, 211, 238, 0.5)'
                            : done
                            ? 'rgba(16, 185, 129, 0.35)'
                            : 'rgba(148, 163, 184, 0.15)'
                        }`,
                        color: active ? '#fff' : done ? '#6ee7b7' : '#94a3b8',
                      }}
                    >
                      {done ? <CheckCircle2 size={13} /> : <Sparkles size={13} />}
                      <span>{label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Example Prompts (6 required prompts) */}
          <div>
            <div className="mono" style={{ fontSize: '0.73rem', color: '#94a3b8', marginBottom: 9 }}>
              EXAMPLE PROMPTS (CLICK TO TRANSFORM):
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {EXAMPLE_PROMPTS.map((promptText) => {
                const isSelected = inputText.trim().toLowerCase() === promptText.toLowerCase();
                return (
                  <button
                    key={promptText}
                    type="button"
                    onClick={() => onSelectSample(promptText)}
                    className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    <Sparkles size={13} />
                    {promptText}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Persisted Task History from SQLite */}
          {taskHistory && taskHistory.length > 0 && (
            <div
              style={{
                marginTop: 14,
                paddingTop: 12,
                borderTop: '1px solid rgba(148, 163, 184, 0.12)',
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 8,
              }}
            >
              <span className="mono" style={{ fontSize: '0.72rem', color: '#94a3b8', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <History size={12} className="text-cyan" />
                RECENT TASKS (SQLITE):
              </span>
              {taskHistory.slice(0, 4).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectSample(t.userInput)}
                  className="badge badge-blue"
                  style={{ cursor: 'pointer' }}
                  title={`Intent: ${t.detectedIntent} (${t.confidence}%)`}
                >
                  {t.userInput}
                </button>
              ))}
            </div>
          )}

          {apiError && (
            <div
              style={{
                marginTop: 12,
                padding: '10px 14px',
                borderRadius: 10,
                background: 'rgba(244, 63, 94, 0.1)',
                border: '1px solid rgba(244, 63, 94, 0.35)',
                fontSize: '0.84rem',
                color: '#fda4af',
              }}
            >
              {apiError}
            </div>
          )}

          {/* Unclear / Empty Intent Fallback */}
          {(detectionResult.status === 'unclear' || detectionResult.status === 'empty') && (
            <div
              className="animate-morph"
              style={{
                marginTop: 16,
                padding: '14px 16px',
                borderRadius: 12,
                background: 'rgba(245, 158, 11, 0.1)',
                border: '1px solid rgba(245, 158, 11, 0.42)',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <AlertTriangle size={18} style={{ color: '#fbbf24', flexShrink: 0 }} />
                <span style={{ fontWeight: 600, fontSize: '0.92rem', color: '#fde68a' }}>
                  {detectionResult.message}
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {SAMPLE_TASKS.map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => onSelectSample(task.prompt)}
                    className="btn btn-orange btn-sm"
                  >
                    Use: {task.shortLabel}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Workspace Controls Strip: Why This Layout + Before/After + Quick Feedback */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            marginBottom: 14,
          }}
        >
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setShowWhyLayout((v) => !v)}
              className={`btn btn-sm ${showWhyLayout ? 'btn-primary' : 'btn-secondary'}`}
            >
              <HelpCircle size={14} />
              Why This Layout?
            </button>
            <button
              type="button"
              onClick={() => setShowBeforeAfter((v) => !v)}
              className={`btn btn-sm ${showBeforeAfter ? 'btn-orange' : 'btn-secondary'}`}
            >
              <Columns size={14} />
              {showBeforeAfter ? 'Hide Before/After Preview' : 'Before / After Preview'}
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Rate this layout:</span>
            <button
              type="button"
              className={`btn btn-sm ${quickVote === 'helpful' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => {
                setQuickVote('helpful');
                onFeedbackVote('helpful');
              }}
            >
              <ThumbsUp size={13} />
              Helpful
            </button>
            <button
              type="button"
              className={`btn btn-sm ${quickVote === 'not_helpful' ? 'btn-orange' : 'btn-secondary'}`}
              onClick={() => {
                setQuickVote('not_helpful');
                onFeedbackVote('not_helpful');
              }}
            >
              <ThumbsDown size={13} />
              Not Helpful
            </button>
          </div>
        </div>

        {/* "Why This Layout?" Explanation Panel */}
        {showWhyLayout && (
          <div
            ref={whyLayoutRef}
            className="cyber-card-static animate-morph"
            style={{
              padding: 18,
              marginBottom: 18,
              borderColor: 'rgba(34, 211, 238, 0.34)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <HelpCircle size={17} className="text-cyan" />
                <h3 style={{ fontSize: '1.05rem' }}>Why This Layout?</h3>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span className="badge badge-cyan">{activeBlueprint.layoutName}</span>
                {detectionResult?.alternativeIntents?.length > 0 && (
                  <span className="badge badge-blue">
                    Alternatives: {detectionResult.alternativeIntents.map((a) => `${a.intent} (${a.confidence}%)`).join(', ')}
                  </span>
                )}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
              {whyBullets.map((reason) => (
                <div
                  key={reason}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: 'rgba(6, 10, 18, 0.65)',
                    borderLeft: '3px solid var(--cyan)',
                    fontSize: '0.84rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {reason}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Inline Before / After Transformation Preview */}
        {showBeforeAfter && (
          <div className="grid-2 animate-morph" style={{ gap: 16, marginBottom: 18 }}>
            <div className="cyber-card-static" style={{ padding: 18 }}>
              <span className="badge" style={{ marginBottom: 10, color: 'var(--text-muted)', border: '1px solid rgba(148,163,184,0.28)' }}>
                BEFORE // STATIC DEFAULT
              </span>
              <div className="grid-2" style={{ gap: 8 }}>
                {['Equal KPI Tile', 'Generic Feed', 'System CPU', 'Invoices', 'Alerts', 'Settings'].map((b) => (
                  <div
                    key={b}
                    style={{
                      padding: 10,
                      borderRadius: 8,
                      border: '1px dashed rgba(148,163,184,0.28)',
                      fontSize: '0.8rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {b}
                  </div>
                ))}
              </div>
            </div>
            <div className="cyber-card-static" style={{ padding: 18, borderColor: 'rgba(34, 211, 238, 0.45)' }}>
              <span className="badge badge-cyan" style={{ marginBottom: 10 }}>
                AFTER // {activeBlueprint.layoutName.toUpperCase()}
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {(activeBlueprint.priorities || []).slice(0, 5).map((p) => (
                  <div
                    key={p.component}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '7px 10px',
                      borderRadius: 8,
                      background: p.visible === false ? 'rgba(15,23,42,0.4)' : 'rgba(34, 211, 238, 0.1)',
                      opacity: p.visible === false ? 0.55 : 1,
                      fontSize: '0.82rem',
                    }}
                  >
                    <span>{p.component}</span>
                    <span className="mono text-cyan">{p.tier}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Active Transformation Telemetry Strip + Context-Aware Sub-Navigation */}
        <div
          className={`cyber-card-static ${adaptations.compactMode ? 'demo-compact' : ''}`}
          style={{
            padding: 20,
            borderColor: 'rgba(56, 189, 248, 0.28)',
            background: 'rgba(8, 13, 24, 0.9)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div key={`scan-${morphKey}`} className="morph-scan-bar" />

          {/* Status Bar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
              paddingBottom: 14,
              marginBottom: 14,
              borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span className="badge badge-cyan">
                <Cpu size={13} />
                INTENT: {activeBlueprint.shortLabel.toUpperCase()}
              </span>
              {detectionResult.status === 'matched' && (
                <span className="badge badge-emerald">
                  Confidence: {Math.min(99, detectionResult.confidence + adaptations.confidenceBoost)}%
                </span>
              )}
              <span className="badge badge-blue">Blueprint: {activeBlueprint.layoutName}</span>
              <span className="badge badge-orange">Density: {activeBlueprint.density}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              {(adaptations.compactMode || adaptations.actionFirst) && (
                <span className="badge badge-emerald">
                  <Sliders size={12} />
                  Adapted:{' '}
                  {[adaptations.compactMode && 'Compact', adaptations.actionFirst && 'Action-First']
                    .filter(Boolean)
                    .join(' + ')}
                </span>
              )}
              {detectionResult.matchedKeywords?.length > 0 && (
                <span className="mono" style={{ fontSize: '0.73rem', color: '#94a3b8' }}>
                  Keywords: [{detectionResult.matchedKeywords.join(', ')}]
                </span>
              )}
            </div>
          </div>

          {/* Context-Aware Dynamic Sub-Navigation */}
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
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }} role="tablist" aria-label="Task-specific navigation">
              {(activeBlueprint.navTabs || []).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              Focus: <strong style={{ color: '#e2e8f0' }}>{activeBlueprint.primaryFocus}</strong>
            </div>
          </div>

          {/* Morphed Workspace Area rendered strictly from Approved Component Registry */}
          <div key={`workspace-${activeBlueprint.id}-${morphKey}`}>
            <ApprovedDashboard
              activeTab={activeTab}
              actionFirst={adaptations.actionFirst}
              data={dashboardData}
              onSelectSample={onSelectSample}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
