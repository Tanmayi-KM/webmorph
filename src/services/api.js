const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

async function requestJson(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    const errMessage =
      data?.error?.message || data?.message || `Request failed with status ${response.status}`;
    throw new Error(errMessage);
  }

  return data;
}

export function checkBackendHealth() {
  return requestJson('/api/health');
}

export function detectIntentApi(input) {
  return requestJson('/api/intent/detect', {
    method: 'POST',
    body: JSON.stringify({ input }),
  });
}

export function transformDashboardApi(payload) {
  return requestJson('/api/dashboard/transform', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function fetchDashboardDataApi(endpoint) {
  return requestJson(endpoint);
}

export function saveTaskApi({ userInput, detectedIntent, confidence }) {
  return requestJson('/api/tasks', {
    method: 'POST',
    body: JSON.stringify({ userInput, detectedIntent, confidence }),
  });
}

export function fetchTasksApi(limit = 15) {
  return requestJson(`/api/tasks?limit=${limit}`);
}

export function submitFeedbackApi({ selectedIntent, rating, feedbackMessage = '' }) {
  return requestJson('/api/feedback', {
    method: 'POST',
    body: JSON.stringify({ selectedIntent, rating, feedbackMessage }),
  });
}

export function fetchFeedbackApi(limit = 15) {
  return requestJson(`/api/feedback?limit=${limit}`);
}

export function fetchPreferencesApi() {
  return requestJson('/api/preferences');
}

export function updatePreferencesApi({ preferredLayout, displaySettings, pinnedComponents }) {
  return requestJson('/api/preferences', {
    method: 'POST',
    body: JSON.stringify({ preferredLayout, displaySettings, pinnedComponents }),
  });
}

export function saveLayoutApi({ name, intent, layoutConfig, isCompact, pinnedComponents }) {
  return requestJson('/api/layouts/save', {
    method: 'POST',
    body: JSON.stringify({ name, intent, layoutConfig, isCompact, pinnedComponents }),
  });
}

export function fetchLayoutsApi(limit = 12) {
  return requestJson(`/api/layouts?limit=${limit}`);
}

export function fetchAnalyticsApi() {
  return requestJson('/api/analytics');
}

export async function downloadReportFromBackend({
  intent = 'PERFORMANCE_REPORT',
  format = 'csv',
  summary = true,
  kpis = true,
  domains = true,
}) {
  const response = await fetch(`${API_BASE}/api/reports/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      intent,
      format,
      options: { summary, kpis, domains },
    }),
  });

  if (!response.ok) {
    throw new Error(`Report generation failed (${response.status})`);
  }

  const blob = await response.blob();
  const disposition = response.headers.get('content-disposition') || '';
  const match = disposition.match(/filename="?([^"]+)"?/i);
  const filename =
    match?.[1] || `webmorph-report-${intent.toLowerCase()}-${new Date().toISOString().slice(0, 10)}.${format}`;

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);

  return filename;
}
