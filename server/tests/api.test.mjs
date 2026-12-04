import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import app from '../src/app.js';
import prisma from '../src/config/prisma.js';
import { detectIntentFromInput } from '../src/services/intentDetectionService.js';

let server;
let baseUrl;

test.before(async () => {
  await prisma.$connect();
  await new Promise((resolve) => {
    server = http.createServer(app);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

test.after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await prisma.$disconnect();
});

test('Intent engine classifies all 5 supported intents and handles unclear prompts', () => {
  const cases = [
    ["Investigate today's failed transactions.", 'TRANSACTIONS'],
    ['Monitor system health.', 'SYSTEM_HEALTH'],
    ['Generate a performance report.', 'PERFORMANCE_REPORT'],
    ['Find urgent issues.', 'URGENT_ISSUES'],
    ['Investigate unusual system behaviour.', 'ACTIVITY_ANALYSIS'],
    ['Analyze recent activities.', 'ACTIVITY_ANALYSIS'],
  ];

  for (const [prompt, expected] of cases) {
    const res = detectIntentFromInput(prompt);
    assert.equal(res.status, 'matched');
    assert.equal(res.detectedIntent, expected);
    assert.ok(res.confidence >= 70);
    assert.ok(Array.isArray(res.relevantComponents) && res.relevantComponents.length > 0);
  }

  const unclear = detectIntentFromInput('order pizza with extra cheese');
  assert.equal(unclear.status, 'unclear');
  assert.ok(Array.isArray(unclear.suggestions) && unclear.suggestions.length >= 4);
});

test('REST API endpoints: health, detect, transform, data, tasks, feedback, layouts, analytics, and reports', async () => {
  // 1. Health
  const healthRes = await fetch(`${baseUrl}/api/health`);
  assert.equal(healthRes.status, 200);
  const healthJson = await healthRes.json();
  assert.equal(healthJson.status, 'ok');

  // 2. Intent detect + validation
  const badRes = await fetch(`${baseUrl}/api/intent/detect`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ input: '' }),
  });
  assert.equal(badRes.status, 400);

  const detectRes = await fetch(`${baseUrl}/api/intent/detect`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ input: 'Check CPU usage and network latency' }),
  });
  assert.equal(detectRes.status, 200);
  const detectJson = await detectRes.json();
  assert.equal(detectJson.detectedIntent, 'SYSTEM_HEALTH');
  assert.ok(Array.isArray(detectJson.whyThisLayout));

  // 3. Transform dashboard
  const tfRes = await fetch(`${baseUrl}/api/dashboard/transform`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ input: 'Find urgent issues' }),
  });
  assert.equal(tfRes.status, 200);
  const tfJson = await tfRes.json();
  assert.equal(tfJson.intent, 'URGENT_ISSUES');
  assert.ok(tfJson.configuration.components.length >= 5);

  // 4. Data endpoints
  for (const path of [
    '/api/dashboard/transactions',
    '/api/dashboard/system-health',
    '/api/dashboard/performance',
    '/api/dashboard/urgent-issues',
    '/api/dashboard/activity',
  ]) {
    const r = await fetch(`${baseUrl}${path}`);
    assert.equal(r.status, 200);
    const j = await r.json();
    assert.equal(j.isDemoData, true);
  }

  // 5. Save & list layouts
  const saveLayoutRes = await fetch(`${baseUrl}/api/layouts/save`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Hackathon Test Preset',
      intent: 'TRANSACTIONS',
      isCompact: true,
      pinnedComponents: ['root_cause_analysis'],
    }),
  });
  assert.equal(saveLayoutRes.status, 201);

  const layoutsRes = await fetch(`${baseUrl}/api/layouts`);
  assert.equal(layoutsRes.status, 200);
  const layoutsJson = await layoutsRes.json();
  assert.ok(layoutsJson.savedConfigurations.length >= 1);
  assert.ok(layoutsJson.layoutHistory.length >= 1);

  // 6. Analytics endpoint
  const analyticsRes = await fetch(`${baseUrl}/api/analytics`);
  assert.equal(analyticsRes.status, 200);
  const analyticsJson = await analyticsRes.json();
  assert.equal(analyticsJson.isLiveApplicationData, true);
  assert.ok(analyticsJson.summary.totalTransformations >= 1);

  // 7. Report generation (CSV and PDF)
  const csvRes = await fetch(`${baseUrl}/api/reports/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ intent: 'TRANSACTIONS', format: 'csv' }),
  });
  assert.equal(csvRes.status, 200);
  assert.ok(csvRes.headers.get('content-type').includes('text/csv'));
  const csvText = await csvRes.text();
  assert.ok(csvText.includes('WebMorph Operational Report'));

  const pdfRes = await fetch(`${baseUrl}/api/reports/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ intent: 'PERFORMANCE_REPORT', format: 'pdf' }),
  });
  assert.equal(pdfRes.status, 200);
  assert.ok(pdfRes.headers.get('content-type').includes('application/pdf'));
  const pdfBuf = Buffer.from(await pdfRes.arrayBuffer());
  assert.ok(pdfBuf.subarray(0, 4).toString() === '%PDF');
});
