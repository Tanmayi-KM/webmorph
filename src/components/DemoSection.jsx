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
  Download,
  Pin,
  Lightbulb,
} from 'lucide-react';
import { EXAMPLE_PROMPTS, SAMPLE_TASKS } from '../utils/intentEngine';
import {
  resolveApprovedDashboard,
  resolveBlueprintWithRegistry,
} from '../registry/componentRegistry';
import { downloadReportFromBackend } from '../services/api';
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
  onToggleAdaptation,
  adaptations,
  pinnedComponents = [],
  forceShowWhySignal = 0,
  inputRef,
  demoActive,
  demoStepIdx,
  demoNotice,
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
  const [exportNotice, setExportNotice] = useState('');
  const [exportingFmt, setExportingFmt] = useState('');

  useEffect(() => {
    setActiveTab('all');
    setMorphKey((k) => k + 1);
    setQuickVote(null);
  }, [activeBlueprint.id]);

  useEffect(() => {
    if (forceShowWhySignal > 0) {
      setShowWhyLayout(true);
    }
  }, [forceShowWhySignal]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onTransform(inputText);
  };

  const ApprovedDashboard = resolveApprovedDashboard(activeBlueprint.id);
  const registryPlan = resolveBlueprintWithRegistry(activeBlueprint, pinnedComponents);
  const whyBullets =
    detectionResult?.whyThisLayout?.length > 0
      ? detectionResult.whyThisLayout
      : activeBlueprint.whyThisLayout || [];
  const recommendations = detectionResult?.recommendedActions || [];

  const handleQuickExport = async (fmt) => {
    const backendIntent = detectionResult?.backendIntent || 'PERFORMANCE_REPORT';
    setExportingFmt(fmt);
    setExportNotice('');
    try {
      const file = await downloadReportFromBackend({ intent: backendIntent, format: fmt });
      setExportNotice(`Downloaded ${file}`);
    } catch (err) {
      setExportNotice(`Export failed: ${err.message}`);
    } finally {
      setExportingFmt('');
    }
  };

  return (
    <section id="demo" className="section" style={{ paddingTop: 48 }}>
      <div className="container">
        <DemoModeBar
          demoActive={demoActive}
          currentStepIdx={demoStepIdx}
          demoNotice={demoNotice}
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
          className="cyber-card-static surface-panel"
          style={{
            padding: 24,
            marginBottom: 20,
            borderColor: 'rgba(34, 211, 238, 0.36)',
            background: 'var(--bg-command)',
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
                  color: 'var(--text-primary)',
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

        {quickVote === 'helpful' && (
          <div
            className="animate-morph"
            style={{
              padding: '10px 14px',
              borderRadius: 10,
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.38)',
              marginBottom: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: '0.84rem',
              color: '#34d399',
            }}
          >
            <CheckCircle2 size={15} />
            <span>
              Feedback saved to SQLite! Reinforced <strong>{activeBlueprint.shortLabel}</strong> priority weights (+{adaptations.confidenceBoost}% boost).
            </span>
          </div>
        )}

        {quickVote === 'not_helpful' && onToggleAdaptation && (
          <div
            className="animate-morph"
            style={{
              padding: '12px 14px',
              borderRadius: 10,
              background: 'rgba(249, 115, 22, 0.1)',
              border: '1px solid rgba(249, 115, 22, 0.38)',
              marginBottom: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <span style={{ fontSize: '0.84rem', color: 'var(--orange-soft)', fontWeight: 600 }}>
              Feedback saved — refine this layout immediately:
            </span>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`btn btn-sm ${adaptations.compactMode ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => onToggleAdaptation('compactMode')}
              >
                {adaptations.compactMode ? 'Compact View: ON' : 'Switch to Compact View'}
              </button>
              <button
                type="button"
                className={`btn btn-sm ${adaptations.actionFirst ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => onToggleAdaptation('actionFirst')}
              >
                {adaptations.actionFirst ? 'Action-First: ON' : 'Promote Actions to Top'}
              </button>
            </div>
          </div>
        )}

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
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10, marginBottom: 14 }}>
              {whyBullets.map((reason) => (
                <div
                  key={reason}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: 'var(--bg-surface)',
                    borderLeft: '3px solid var(--cyan)',
                    fontSize: '0.84rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {reason}
                </div>
              ))}
            </div>

            {/* Approved Registry Component Resolution Summary */}
            <div
              style={{
                paddingTop: 12,
                borderTop: '1px solid rgba(148, 163, 184, 0.14)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
                alignItems: 'center',
              }}
            >
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                APPROVED REGISTRY ORDER:
              </span>
              {registryPlan.map((mod) => (
                <span
                  key={mod.componentId}
                  className={`badge ${
                    !mod.visibility
                      ? ''
                      : mod.priority === 'P0'
                      ? 'badge-orange'
                      : mod.priority === 'P1'
                      ? 'badge-cyan'
                      : 'badge-blue'
                  }`}
                  style={
                    !mod.visibility
                      ? {
                          opacity: 0.55,
                          color: 'var(--text-muted)',
                          border: '1px solid rgba(148,163,184,0.22)',
                          textDecoration: 'line-through',
                        }
                      : undefined
                  }
                  title={`ID: ${mod.componentId} | Span: ${mod.layoutConfig.span}/12 (${mod.layoutConfig.region})`}
                >
                  {mod.priority === 'P0' && <Pin size={11} />}
                  {mod.componentName} ({mod.priority})
                </span>
              ))}
            </div>

            {recommendations.length > 0 && (
              <div
                style={{
                  marginTop: 12,
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: 'var(--bg-surface)',
                  border: '1px solid rgba(249, 115, 22, 0.25)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Lightbulb size={14} className="text-orange" />
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--orange-soft)' }}>
                  RECOMMENDED ACTIONS:
                </span>
                {recommendations.map((rec) => (
                  <span key={rec} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    • {rec}
                  </span>
                ))}
              </div>
            )}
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
                {registryPlan.slice(0, 6).map((p) => (
                  <div
                    key={p.componentId}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                      padding: '7px 10px',
                      borderRadius: 8,
                      background: !p.visibility ? 'var(--bg-surface)' : 'rgba(34, 211, 238, 0.1)',
                      opacity: !p.visibility ? 0.55 : 1,
                      fontSize: '0.82rem',
                    }}
                  >
                    <span>
                      {p.componentName}{' '}
                      <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        [{p.layoutConfig.span}-col]
                      </span>
                    </span>
                    <span className="mono text-cyan">{p.tier}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Active Transformation Telemetry Strip + Context-Aware Sub-Navigation */}
        <div
          id="morphed-workspace-canvas"
          className={`cyber-card-static surface-panel ${adaptations.compactMode ? 'demo-compact' : ''}`}
          style={{
            padding: 20,
            borderColor: 'rgba(56, 189, 248, 0.28)',
            background: 'var(--bg-workspace)',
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
                <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                  Keywords: [{detectionResult.matchedKeywords.join(', ')}]
                </span>
              )}
              {activeBlueprint.id !== 'overview' && (
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={Boolean(exportingFmt)}
                    onClick={() => handleQuickExport('csv')}
                    title={`Download ${activeBlueprint.shortLabel} CSV Report`}
                  >
                    <Download size={12} />
                    {exportingFmt === 'csv' ? 'Exporting...' : 'CSV'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-orange btn-sm"
                    disabled={Boolean(exportingFmt)}
                    onClick={() => handleQuickExport('pdf')}
                    title={`Download ${activeBlueprint.shortLabel} PDF Report`}
                  >
                    <Download size={12} />
                    {exportingFmt === 'pdf' ? 'Exporting...' : 'PDF'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {exportNotice && (
            <div
              className="mono"
              style={{
                marginBottom: 12,
                padding: '7px 12px',
                borderRadius: 8,
                background: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                color: '#34d399',
                fontSize: '0.76rem',
              }}
            >
              {exportNotice}
            </div>
          )}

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

            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Focus: <strong style={{ color: 'var(--text-primary)' }}>{activeBlueprint.primaryFocus}</strong>
            </div>
          </div>

          {/* Morphed Workspace Area rendered strictly from Approved Component Registry */}
          <div key={`workspace-${activeBlueprint.id}-${morphKey}`}>
            <ApprovedDashboard
              activeTab={activeTab}
              actionFirst={adaptations.actionFirst}
              pinnedComponents={pinnedComponents}
              componentConfig={activeBlueprint.components}
              blueprint={activeBlueprint}
              data={dashboardData}
              onSelectSample={onSelectSample}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
