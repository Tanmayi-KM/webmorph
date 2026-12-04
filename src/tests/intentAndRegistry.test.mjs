import test from 'node:test';
import assert from 'node:assert/strict';
import { detectUserIntent, EXAMPLE_PROMPTS } from '../utils/intentEngine.js';
import {
  COMPONENT_REGISTRY,
  getPinnableComponents,
  orderDashboardSections,
  resolveBlueprintWithRegistry,
} from '../registry/registryUtils.js';

test('Frontend intent engine classifies all example prompts and rejects empty/unclear prompts', () => {
  const expectedByPrompt = [
    ["Investigate today's failed transactions.", 'failed_transactions'],
    ['Monitor system health.', 'system_health'],
    ['Generate a performance report.', 'performance_report'],
    ['Find urgent issues.', 'urgent_issues'],
    ['Analyze recent activities.', 'recent_activities'],
    ['Investigate unusual system behaviour.', 'recent_activities'],
  ];

  assert.equal(EXAMPLE_PROMPTS.length, 6);

  for (const [prompt, expectedId] of expectedByPrompt) {
    const result = detectUserIntent(prompt);
    assert.equal(result.status, 'matched');
    assert.equal(result.intentId, expectedId);
    assert.ok(result.confidence >= 72);
  }

  const empty = detectUserIntent('   ');
  assert.equal(empty.status, 'empty');

  const unclear = detectUserIntent('book a flight to paris');
  assert.equal(unclear.status, 'unclear');
  assert.equal(unclear.intentId, 'overview');
});

test('Component registry promotes pinned modules and filters hidden modules deterministically', () => {
  assert.ok(COMPONENT_REGISTRY.length >= 15);
  assert.ok(getPinnableComponents().length === COMPONENT_REGISTRY.length);

  const sections = [
    { id: 'transaction_statistics' },
    { id: 'failed_transactions' },
    { id: 'resolution_suggestions' },
    { id: 'cpu_memory_telemetry' },
  ];

  const componentConfig = [
    { id: 'transaction_statistics', order: 1, visible: true, priority: 'P1', tier: 'P1 — Elevated' },
    { id: 'failed_transactions', order: 2, visible: true, priority: 'P1', tier: 'P1 — Elevated' },
    { id: 'resolution_suggestions', order: 3, visible: true, priority: 'P1', tier: 'P1 — Actionable' },
    { id: 'cpu_memory_telemetry', order: 99, visible: false, priority: 'Hidden', tier: 'Hidden' },
  ];

  const ordered = orderDashboardSections(sections, componentConfig, ['resolution_suggestions']);
  assert.equal(ordered.length, 3);
  assert.equal(ordered[0].id, 'resolution_suggestions');
  assert.equal(ordered[0].isPinned, true);
  assert.equal(ordered[0].priority, 'P0');
  assert.ok(!ordered.some((s) => s.id === 'cpu_memory_telemetry'));

  const resolved = resolveBlueprintWithRegistry(
    { intent: 'TRANSACTIONS', components: componentConfig },
    ['resolution_suggestions']
  );
  const pinnedEntry = resolved.find((r) => r.componentId === 'resolution_suggestions');
  assert.equal(pinnedEntry.priority, 'P0');
  assert.equal(pinnedEntry.order, -1);
});
