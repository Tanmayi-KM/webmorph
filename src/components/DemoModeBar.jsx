import React from 'react';
import { PlayCircle, SkipForward, RotateCcw, X, Sparkles } from 'lucide-react';

export const DEMO_STEPS = [
  {
    step: 1,
    title: 'Show Default Dashboard',
    description: 'Baseline neutral layout before any user intent is detected.',
    actionLabel: 'Show Default Baseline',
    type: 'reset',
  },
  {
    step: 2,
    title: 'Enter "Investigate today\'s failed transactions"',
    description: 'Pre-fills the natural-language task prompt to inspect payment failures.',
    actionLabel: 'Fill Transactions Prompt',
    type: 'fill',
    prompt: "Investigate today's failed transactions.",
  },
  {
    step: 3,
    title: 'Intent Detection & Transformation Sequence',
    description: 'Runs the 5-stage animated adaptive pipeline & backend intent classifier.',
    actionLabel: 'Run Transformation',
    type: 'transform',
    prompt: "Investigate today's failed transactions.",
  },
  {
    step: 4,
    title: 'Transaction Investigation Dashboard',
    description: 'Inspect Failed Transactions, Root Cause Analysis, filters & Resolution actions.',
    actionLabel: 'Highlight Forensics',
    type: 'focus_workspace',
  },
  {
    step: 5,
    title: 'Enter "Monitor system health"',
    description: 'Switches objective to live cluster & resource monitoring.',
    actionLabel: 'Fill System Health Prompt',
    type: 'fill',
    prompt: 'Monitor system health.',
  },
  {
    step: 6,
    title: 'Transform to System Monitoring Dashboard',
    description: 'Reconfigures layout into 12-col CPU, Memory, Network & Active Alerts.',
    actionLabel: 'Morph to System Health',
    type: 'transform',
    prompt: 'Monitor system health.',
  },
  {
    step: 7,
    title: 'Enter "Find urgent issues"',
    description: 'Switches objective to critical incident triage.',
    actionLabel: 'Fill Urgent Issues Prompt',
    type: 'fill',
    prompt: 'Find urgent issues.',
  },
  {
    step: 8,
    title: 'Critical Alerts & Recommended Actions',
    description: 'Displays War-Room P0/P1 alerts, Incident Timeline, and mitigation runbook.',
    actionLabel: 'Morph to Urgent Issues',
    type: 'transform',
    prompt: 'Find urgent issues.',
  },
  {
    step: 9,
    title: 'Inspect "Why This Layout?" Explanation',
    description: 'Scrolls to the transparent explanation of prioritized and suppressed components.',
    actionLabel: 'Show Why This Layout',
    type: 'show_why',
  },
  {
    step: 10,
    title: 'Submit Feedback & Persist in SQLite',
    description: 'Records Helpful feedback to reinforce layout weights in SQLite.',
    actionLabel: 'Submit Helpful Feedback',
    type: 'submit_feedback',
  },
];

export default function DemoModeBar({
  demoActive,
  currentStepIdx,
  onExecuteStep,
  onNextStep,
  onResetDemo,
  onCloseDemo,
}) {
  if (!demoActive) return null;

  const current = DEMO_STEPS[currentStepIdx] || DEMO_STEPS[0];

  return (
    <div
      className="cyber-card-static animate-morph"
      style={{
        padding: 18,
        marginBottom: 22,
        borderColor: 'rgba(249, 115, 22, 0.5)',
        background: 'linear-gradient(135deg, rgba(30, 18, 12, 0.85), rgba(10, 16, 28, 0.96))',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span className="badge badge-orange">
            <PlayCircle size={13} />
            HACKATHON DEMO MODE // STEP {current.step} OF {DEMO_STEPS.length}
          </span>
          <strong style={{ fontSize: '1.02rem', color: '#fff' }}>{current.title}</strong>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onExecuteStep(current)}
          >
            <Sparkles size={13} />
            {current.actionLabel}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onNextStep}
            disabled={currentStepIdx >= DEMO_STEPS.length - 1}
          >
            Next Step
            <SkipForward size={13} />
          </button>
          <button
            type="button"
            className="btn btn-orange btn-sm"
            onClick={onResetDemo}
          >
            <RotateCcw size={13} />
            Reset Demo
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onCloseDemo}
            aria-label="Close Demo Mode"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      <p style={{ fontSize: '0.88rem', color: '#cbd5e1', marginBottom: 12 }}>
        {current.description}
      </p>

      {/* Step Pills */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {DEMO_STEPS.map((s, idx) => {
          const isCurrent = idx === currentStepIdx;
          const isDone = idx < currentStepIdx;
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => onExecuteStep(s, idx)}
              className="mono"
              style={{
                padding: '4px 9px',
                borderRadius: 7,
                fontSize: '0.72rem',
                fontWeight: 600,
                cursor: 'pointer',
                border: isCurrent
                  ? '1px solid var(--orange)'
                  : isDone
                  ? '1px solid rgba(34, 211, 238, 0.4)'
                  : '1px solid rgba(148, 163, 184, 0.2)',
                background: isCurrent
                  ? 'rgba(249, 115, 22, 0.22)'
                  : isDone
                  ? 'rgba(34, 211, 238, 0.14)'
                  : 'rgba(15, 23, 42, 0.65)',
                color: isCurrent ? '#fdba74' : isDone ? '#67e8f9' : '#94a3b8',
              }}
            >
              Step {s.step}
            </button>
          );
        })}
      </div>
    </div>
  );
}
