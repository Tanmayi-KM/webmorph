import React, { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import LandingDetailsSection from './components/LandingDetailsSection';
import ProblemSection from './components/ProblemSection';
import ChallengeSection from './components/ChallengeSection';
import DemoSection from './components/DemoSection';
import TransformationSection from './components/TransformationSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import AnalyticsPage from './components/AnalyticsPage';
import ActivityHistoryPage from './components/ActivityHistoryPage';
import PersonalizationPage from './components/PersonalizationPage';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import { DEMO_STEPS } from './components/DemoModeBar';
import {
  DEFAULT_BLUEPRINT,
  SAMPLE_TASKS,
  detectUserIntent,
  getBlueprintById,
} from './utils/intentEngine';
import {
  checkBackendHealth,
  detectIntentApi,
  transformDashboardApi,
  fetchDashboardDataApi,
  saveTaskApi,
  fetchTasksApi,
  submitFeedbackApi,
  fetchFeedbackApi,
  fetchPreferencesApi,
  updatePreferencesApi,
  saveLayoutApi,
  fetchLayoutsApi,
} from './services/api';

const BACKEND_TO_FRONTEND_ID = {
  TRANSACTIONS: 'failed_transactions',
  SYSTEM_HEALTH: 'system_health',
  PERFORMANCE_REPORT: 'performance_report',
  URGENT_ISSUES: 'urgent_issues',
  ACTIVITY_ANALYSIS: 'recent_activities',
  RECENT_ACTIVITIES: 'recent_activities',
  OVERVIEW: 'overview',
};

const FRONTEND_TO_BACKEND_ID = {
  failed_transactions: 'TRANSACTIONS',
  system_health: 'SYSTEM_HEALTH',
  performance_report: 'PERFORMANCE_REPORT',
  urgent_issues: 'URGENT_ISSUES',
  recent_activities: 'ACTIVITY_ANALYSIS',
  overview: 'OVERVIEW',
};

const DATA_ENDPOINTS = {
  TRANSACTIONS: '/api/dashboard/transactions',
  SYSTEM_HEALTH: '/api/dashboard/system-health',
  PERFORMANCE_REPORT: '/api/dashboard/performance',
  URGENT_ISSUES: '/api/dashboard/urgent-issues',
  ACTIVITY_ANALYSIS: '/api/dashboard/activity',
  RECENT_ACTIVITIES: '/api/dashboard/activity',
};

function mergeBackendConfig(configuration) {
  if (!configuration) return DEFAULT_BLUEPRINT;
  const fallback = getBlueprintById(configuration.id);
  return {
    ...fallback,
    ...configuration,
    navTabs: configuration.navTabs || fallback.navTabs,
    priorities: configuration.priorities || fallback.priorities,
  };
}

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [theme, setTheme] = useState('dark');
  const [inputText, setInputText] = useState('');
  const [detectionResult, setDetectionResult] = useState({
    status: 'idle',
    intentId: 'overview',
    backendIntent: 'OVERVIEW',
    confidence: 0,
    alternativeIntents: [],
    matchedKeywords: [],
    recommendedActions: [],
    whyThisLayout: DEFAULT_BLUEPRINT.priorities?.map((p) => p.reason) || [],
    blueprint: DEFAULT_BLUEPRINT,
    message: '',
  });
  const [activeBlueprint, setActiveBlueprint] = useState(DEFAULT_BLUEPRINT);
  const [dashboardData, setDashboardData] = useState(null);
  const [adaptations, setAdaptations] = useState({
    compactMode: false,
    actionFirst: false,
    confidenceBoost: 0,
  });
  const [preferredLayout, setPreferredLayout] = useState('OVERVIEW');
  const [pinnedComponents, setPinnedComponents] = useState([]);
  const [savedConfigurations, setSavedConfigurations] = useState([]);
  const [layoutStack, setLayoutStack] = useState([]);
  const [feedbackLog, setFeedbackLog] = useState([]);
  const [taskHistory, setTaskHistory] = useState([]);
  const [backendStatus, setBackendStatus] = useState('checking');
  const [isTransforming, setIsTransforming] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [apiError, setApiError] = useState('');

  // Guided Hackathon Demo Mode state
  const [demoActive, setDemoActive] = useState(false);
  const [demoStepIdx, setDemoStepIdx] = useState(0);
  const [demoNotice, setDemoNotice] = useState('');
  const [forceShowWhySignal, setForceShowWhySignal] = useState(0);

  const demoInputRef = useRef(null);
  const whyLayoutRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    let active = true;

    async function hydrateFromBackend() {
      try {
        await checkBackendHealth();
        if (!active) return;
        setBackendStatus('connected');

        const [prefRes, tasksRes, fbRes, layoutsRes] = await Promise.all([
          fetchPreferencesApi(),
          fetchTasksApi(15),
          fetchFeedbackApi(15),
          fetchLayoutsApi(12),
        ]);

        if (!active) return;

        if (tasksRes?.tasks) setTaskHistory(tasksRes.tasks);
        if (layoutsRes?.savedConfigurations) setSavedConfigurations(layoutsRes.savedConfigurations);
        if (layoutsRes?.layoutHistory) setLayoutStack(layoutsRes.layoutHistory);

        if (fbRes?.records?.length) {
          setFeedbackLog(
            fbRes.records.map((rec) => ({
              id: `db-${rec.id}`,
              text: rec.feedbackMessage
                ? `${rec.rating === 'note' ? 'Feedback note' : `Marked ${rec.rating}`}: "${rec.feedbackMessage}"`
                : `User marked layout ${rec.rating.replace('_', ' ')}`,
              tone: rec.rating === 'not_helpful' ? 'orange' : 'cyan',
              intent: rec.selectedIntent,
              time: new Date(rec.createdAt).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              }),
            }))
          );
        }

        const pref = prefRes?.preference;
        if (pref) {
          setPreferredLayout(pref.preferredLayout || 'OVERVIEW');
          setPinnedComponents(Array.isArray(pref.pinnedComponents) ? pref.pinnedComponents : []);

          if (pref.displaySettings) {
            if (pref.displaySettings.theme === 'light' || pref.displaySettings.theme === 'dark') {
              setTheme(pref.displaySettings.theme);
            }
            setAdaptations({
              compactMode: Boolean(pref.displaySettings.compactMode),
              actionFirst: Boolean(pref.displaySettings.actionFirst),
              confidenceBoost: Number(pref.displaySettings.confidenceBoost) || 0,
            });
          }

          if (pref.preferredLayout && pref.preferredLayout !== 'OVERVIEW') {
            const tfRes = await transformDashboardApi({ intent: pref.preferredLayout });
            if (!active) return;
            const bp = mergeBackendConfig(tfRes.configuration);
            setActiveBlueprint(bp);
            setDetectionResult({
              status: 'matched',
              intentId: bp.id,
              backendIntent: pref.preferredLayout,
              confidence: tfRes.confidence || 95,
              alternativeIntents: tfRes.alternativeIntents || [],
              matchedKeywords: [],
              whyThisLayout: tfRes.whyThisLayout || bp.whyThisLayout || [],
              recommendedActions: tfRes.recommendedActions || [],
              blueprint: bp,
              message: tfRes.message,
            });
            if (DATA_ENDPOINTS[pref.preferredLayout]) {
              const dataRes = await fetchDashboardDataApi(DATA_ENDPOINTS[pref.preferredLayout]);
              if (active) setDashboardData(dataRes);
            }
          }
        }
      } catch {
        if (active) {
          setBackendStatus('offline');
        }
      }
    }

    hydrateFromBackend();
    return () => {
      active = false;
    };
  }, []);

  const navigateToPage = (pageId, focusDemoInput = false) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (pageId === 'workspace' && focusDemoInput) {
      setTimeout(() => demoInputRef.current?.focus(), 350);
    }
  };

  const addLog = (text, tone = 'cyan', intentLabel = activeBlueprint.shortLabel) => {
    const time = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setFeedbackLog((prev) => [
      { id: `${Date.now()}-${Math.random()}`, text, tone, intent: intentLabel, time },
      ...prev.slice(0, 14),
    ]);
  };

  const runProcessingAnimation = async () => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProcessingStep(5);
      return;
    }
    for (let step = 0; step < 5; step += 1) {
      setProcessingStep(step);
      // Fast responsive step pacing (~140ms per stage)
      // eslint-disable-next-line no-await-in-loop
      await new Promise((resolve) => setTimeout(resolve, 140));
    }
    setProcessingStep(5);
  };

  const runFullTransformationWorkflow = async (rawText) => {
    const trimmed = (rawText || '').trim();
    setApiError('');

    if (!trimmed) {
      setDetectionResult({
        status: 'empty',
        intentId: 'overview',
        backendIntent: 'OVERVIEW',
        confidence: 0,
        alternativeIntents: [],
        matchedKeywords: [],
        whyThisLayout: [],
        blueprint: DEFAULT_BLUEPRINT,
        message: 'Please enter a task or choose one of the suggested objectives below.',
      });
      return;
    }

    setIsTransforming(true);
    try {
      const [detectRes] = await Promise.all([
        detectIntentApi(trimmed),
        runProcessingAnimation(),
      ]);
      setBackendStatus('connected');

      if (detectRes.status === 'unclear') {
        setDetectionResult({
          status: 'unclear',
          intentId: 'overview',
          backendIntent: 'OVERVIEW',
          confidence: detectRes.confidence || 0,
          alternativeIntents: detectRes.alternativeIntents || [],
          matchedKeywords: detectRes.matchedKeywords || [],
          whyThisLayout: [],
          blueprint: DEFAULT_BLUEPRINT,
          message: detectRes.message,
        });
        setIsTransforming(false);
        return;
      }

      const transformRes = await transformDashboardApi({
        input: trimmed,
        intent: detectRes.detectedIntent || detectRes.intent,
      });
      const canonicalIntent = detectRes.detectedIntent || detectRes.intent;
      const dataEndpoint =
        transformRes?.configuration?.dataEndpoint || DATA_ENDPOINTS[canonicalIntent];
      const dataRes = dataEndpoint ? await fetchDashboardDataApi(dataEndpoint) : transformRes.data;

      await Promise.all([
        saveTaskApi({
          userInput: trimmed,
          detectedIntent: canonicalIntent,
          confidence: detectRes.confidence,
        }),
        updatePreferencesApi({
          preferredLayout: canonicalIntent,
          displaySettings: { ...adaptations, theme },
          pinnedComponents,
        }),
      ]);

      const [tasksList, layoutsRes] = await Promise.all([
        fetchTasksApi(15),
        fetchLayoutsApi(12),
      ]);
      if (tasksList?.tasks) setTaskHistory(tasksList.tasks);
      if (layoutsRes?.layoutHistory) setLayoutStack(layoutsRes.layoutHistory);

      const morphedBlueprint = mergeBackendConfig(transformRes.configuration);
      setPreferredLayout(canonicalIntent);
      setActiveBlueprint(morphedBlueprint);
      setDashboardData(dataRes);
      setDetectionResult({
        status: 'matched',
        intentId: morphedBlueprint.id,
        backendIntent: canonicalIntent,
        confidence: detectRes.confidence,
        alternativeIntents: detectRes.alternativeIntents || [],
        matchedKeywords: detectRes.matchedKeywords || [],
        whyThisLayout: transformRes.whyThisLayout || morphedBlueprint.whyThisLayout || [],
        recommendedActions: detectRes.recommendedActions || [],
        blueprint: morphedBlueprint,
        message: detectRes.message,
      });

      addLog(
        `Workspace transformed to "${morphedBlueprint.layoutName}" (${detectRes.confidence}% confidence).`,
        'cyan',
        morphedBlueprint.shortLabel
      );
    } catch (err) {
      setBackendStatus('offline');
      setApiError(`Backend unreachable (${err.message}); using local intent engine fallback.`);
      const localResult = detectUserIntent(trimmed);
      setDetectionResult({
        ...localResult,
        backendIntent: FRONTEND_TO_BACKEND_ID[localResult.intentId] || 'OVERVIEW',
        alternativeIntents: [],
        whyThisLayout: [],
      });
      if (localResult.status === 'matched') {
        setActiveBlueprint(localResult.blueprint);
        setDashboardData(null);
      }
    } finally {
      setIsTransforming(false);
    }
  };

  const handleSelectSample = (promptText) => {
    setInputText(promptText);
    if (activePage !== 'workspace') {
      navigateToPage('workspace');
    }
    runFullTransformationWorkflow(promptText);
  };

  const handleLaunchIntentById = async (intentId, shouldNavigate = true) => {
    const normalizedId = BACKEND_TO_FRONTEND_ID[intentId] || intentId;
    const task = SAMPLE_TASKS.find((t) => t.id === normalizedId);
    if (shouldNavigate) {
      navigateToPage('workspace');
    }
    if (task) {
      setInputText(task.prompt);
      await runFullTransformationWorkflow(task.prompt);
    } else {
      const bp = getBlueprintById(normalizedId);
      setActiveBlueprint(bp);
    }
  };

  const handleRestorePrevious = async () => {
    if (layoutStack.length < 2) {
      await handleReset();
      return;
    }
    const previous = layoutStack[1];
    if (previous.userInput && previous.userInput.trim()) {
      setInputText(previous.userInput);
      await runFullTransformationWorkflow(previous.userInput);
    } else {
      await handleLaunchIntentById(previous.intent, true);
    }
    addLog(`Restored previous layout: ${previous.layoutName}.`, 'orange');
  };

  const handleReset = async () => {
    setInputText('');
    setApiError('');
    setPreferredLayout('OVERVIEW');
    setActiveBlueprint(DEFAULT_BLUEPRINT);
    setDashboardData(null);
    setDetectionResult({
      status: 'idle',
      intentId: 'overview',
      backendIntent: 'OVERVIEW',
      confidence: 0,
      alternativeIntents: [],
      matchedKeywords: [],
      whyThisLayout: [],
      blueprint: DEFAULT_BLUEPRINT,
      message: '',
    });
    const resetSettings = {
      compactMode: false,
      actionFirst: false,
      confidenceBoost: 0,
      theme,
    };
    setAdaptations({ compactMode: false, actionFirst: false, confidenceBoost: 0 });

    try {
      await updatePreferencesApi({
        preferredLayout: 'OVERVIEW',
        displaySettings: resetSettings,
        pinnedComponents,
      });
      addLog('Dashboard reset & persisted to SQLite preferences.', 'orange', 'Default Overview');
    } catch {
      addLog('Dashboard reset to baseline layout.', 'orange', 'Default Overview');
    }
  };

  const persistPrefs = async (nextSettings, nextLayout = preferredLayout, nextPinned = pinnedComponents) => {
    try {
      await updatePreferencesApi({
        preferredLayout: nextLayout,
        displaySettings: { ...nextSettings, theme },
        pinnedComponents: nextPinned,
      });
    } catch {
      // ignore if offline
    }
  };

  const handleFeedbackVote = async (vote) => {
    const backendIntent = FRONTEND_TO_BACKEND_ID[activeBlueprint.id] || 'OVERVIEW';

    if (vote === 'helpful') {
      const nextSettings = {
        ...adaptations,
        confidenceBoost: Math.min(8, adaptations.confidenceBoost + 2),
      };
      setAdaptations(nextSettings);
      await persistPrefs(nextSettings);
      addLog(`User marked "${activeBlueprint.shortLabel}" Helpful — confidence reinforced.`, 'cyan');
    } else {
      addLog(`User marked "${activeBlueprint.shortLabel}" Not Helpful — adaptation surfaced.`, 'orange');
    }

    try {
      await submitFeedbackApi({
        selectedIntent: backendIntent,
        rating: vote,
        feedbackMessage: '',
      });
    } catch {
      // non-fatal
    }
  };

  const handleFeedbackMessage = async (msg) => {
    const backendIntent = FRONTEND_TO_BACKEND_ID[activeBlueprint.id] || 'OVERVIEW';
    const lower = msg.toLowerCase();
    const nextSettings = { ...adaptations };
    let changed = false;

    if (lower.includes('compact') || lower.includes('dense')) {
      nextSettings.compactMode = true;
      changed = true;
    }
    if (lower.includes('action') || lower.includes('top') || lower.includes('control')) {
      nextSettings.actionFirst = true;
      changed = true;
    }
    if (changed) {
      setAdaptations(nextSettings);
      await persistPrefs(nextSettings);
    }

    addLog(`Feedback note: "${msg}"`, 'cyan');
    try {
      await submitFeedbackApi({
        selectedIntent: backendIntent,
        rating: 'note',
        feedbackMessage: msg,
      });
    } catch {
      // non-fatal
    }
  };

  const handleToggleAdaptation = (key) => {
    setAdaptations((prev) => {
      const nextVal = !prev[key];
      const nextSettings = { ...prev, [key]: nextVal };
      const label = key === 'compactMode' ? 'Compact Density' : 'Action-First Ordering';
      addLog(`${label} ${nextVal ? 'enabled' : 'disabled'} in preferences.`, 'orange');
      persistPrefs(nextSettings);
      return nextSettings;
    });
  };

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      updatePreferencesApi({
        preferredLayout,
        displaySettings: { ...adaptations, theme: next },
        pinnedComponents,
      }).catch(() => {});
      return next;
    });
  };

  const handleSelectPreferredLayout = async (layoutIntent) => {
    setPreferredLayout(layoutIntent);
    await persistPrefs(adaptations, layoutIntent, pinnedComponents);
    if (layoutIntent === 'OVERVIEW') {
      await handleReset();
    } else {
      await handleLaunchIntentById(layoutIntent, false);
    }
  };

  const handleTogglePinComponent = async (componentId) => {
    const nextPinned = pinnedComponents.includes(componentId)
      ? pinnedComponents.filter((id) => id !== componentId)
      : [...pinnedComponents, componentId];
    setPinnedComponents(nextPinned);
    await persistPrefs(adaptations, preferredLayout, nextPinned);
    if (preferredLayout !== 'OVERVIEW') {
      const tfRes = await transformDashboardApi({ intent: preferredLayout }).catch(() => null);
      if (tfRes?.configuration) {
        setActiveBlueprint(mergeBackendConfig(tfRes.configuration));
      }
    }
  };

  const handleSaveConfiguration = async (name) => {
    const backendIntent = FRONTEND_TO_BACKEND_ID[activeBlueprint.id] || 'OVERVIEW';
    const res = await saveLayoutApi({
      name,
      intent: backendIntent,
      layoutConfig: activeBlueprint,
      isCompact: adaptations.compactMode,
      pinnedComponents,
    });
    if (res?.savedConfiguration) {
      setSavedConfigurations((prev) => [res.savedConfiguration, ...prev]);
    }
  };

  const handleApplySavedConfiguration = async (cfg) => {
    const nextSettings = { ...adaptations, compactMode: Boolean(cfg.isCompact) };
    setAdaptations(nextSettings);
    setPinnedComponents(cfg.pinnedComponents || []);
    await persistPrefs(nextSettings, cfg.intent, cfg.pinnedComponents || []);
    await handleLaunchIntentById(cfg.intent, true);
  };

  const handleExecuteDemoStep = async (stepObj, explicitIdx = null) => {
    setDemoNotice('');
    if (explicitIdx !== null) {
      setDemoStepIdx(explicitIdx);
    }
    switch (stepObj.type) {
      case 'reset':
        await handleReset();
        setDemoNotice('Baseline neutral overview restored.');
        break;
      case 'fill':
        setInputText(stepObj.prompt);
        demoInputRef.current?.focus();
        setDemoNotice(`Prompt entered: "${stepObj.prompt}" — ready to transform.`);
        break;
      case 'transform':
        setInputText(stepObj.prompt);
        await runFullTransformationWorkflow(stepObj.prompt);
        setDemoNotice(`Workspace morphed for "${stepObj.prompt}".`);
        break;
      case 'focus_workspace':
        if (activeBlueprint.id !== 'failed_transactions') {
          setInputText("Investigate today's failed transactions.");
          await runFullTransformationWorkflow("Investigate today's failed transactions.");
        }
        document.getElementById('morphed-workspace-canvas')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
        setDemoNotice('Inspecting Transaction Investigation Dashboard.');
        break;
      case 'show_why':
        setForceShowWhySignal((n) => n + 1);
        setTimeout(() => {
          whyLayoutRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 80);
        setDemoNotice('Highlighted "Why This Layout?" registry explanation.');
        break;
      case 'submit_feedback':
        await handleFeedbackVote('helpful');
        setDemoNotice('Helpful feedback saved to SQLite! Demo sequence complete.');
        break;
      default:
        break;
    }
  };

  const handleNextDemoStep = () => {
    const nextIdx = Math.min(DEMO_STEPS.length - 1, demoStepIdx + 1);
    setDemoStepIdx(nextIdx);
    handleExecuteDemoStep(DEMO_STEPS[nextIdx], nextIdx);
  };

  return (
    <ErrorBoundary onRecover={() => navigateToPage('home')}>
      <div>
        <Navbar
          activePage={activePage}
          activeBlueprint={activeBlueprint}
          backendStatus={backendStatus}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onNavigatePage={(page) => navigateToPage(page)}
          onStartDemoMode={() => {
            setDemoActive(true);
            setDemoStepIdx(0);
            setDemoNotice('Hackathon Demo Mode active — click "Show Default Baseline" or "Next Step".');
            navigateToPage('workspace');
          }}
        />

        <main>
          {activePage === 'home' && (
            <>
              <HeroSection
                onExploreWebMorph={() => {
                  const el = document.getElementById('explore-overview');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                onLiveDemo={() => navigateToPage('workspace', true)}
                onLaunchIntent={(id) => handleLaunchIntentById(id, true)}
              />
              <LandingDetailsSection onGoToWorkspace={() => navigateToPage('workspace', true)} />
            </>
          )}

          {activePage === 'workspace' && (
            <DemoSection
              inputText={inputText}
              onInputChange={setInputText}
              detectionResult={detectionResult}
              activeBlueprint={activeBlueprint}
              dashboardData={dashboardData}
              backendStatus={backendStatus}
              isTransforming={isTransforming}
              processingStep={processingStep}
              apiError={apiError}
              taskHistory={taskHistory}
              canRestorePrevious={layoutStack.length > 1 || activeBlueprint.id !== 'overview'}
              onRestorePrevious={handleRestorePrevious}
              onTransform={runFullTransformationWorkflow}
              onSelectSample={handleSelectSample}
              onReset={handleReset}
              onFeedbackVote={handleFeedbackVote}
              onToggleAdaptation={handleToggleAdaptation}
              adaptations={adaptations}
              pinnedComponents={pinnedComponents}
              forceShowWhySignal={forceShowWhySignal}
              inputRef={demoInputRef}
              demoActive={demoActive}
              demoStepIdx={demoStepIdx}
              demoNotice={demoNotice}
              onExecuteDemoStep={handleExecuteDemoStep}
              onNextDemoStep={handleNextDemoStep}
              onResetDemo={() => {
                setDemoStepIdx(0);
                setDemoNotice('Demo reset to Step 1.');
                handleReset();
              }}
              onCloseDemo={() => setDemoActive(false)}
              whyLayoutRef={whyLayoutRef}
            />
          )}

          {activePage === 'analytics' && (
            <AnalyticsPage onRunPrompt={(prompt) => handleSelectSample(prompt)} />
          )}

          {activePage === 'history' && (
            <ActivityHistoryPage
              onRunPrompt={(prompt) => handleSelectSample(prompt)}
              onRestoreLayoutRecord={(rec) => handleLaunchIntentById(rec.intent, true)}
            />
          )}

          {activePage === 'personalization' && (
            <PersonalizationPage
              activeBlueprint={activeBlueprint}
              preferredLayout={preferredLayout}
              adaptations={adaptations}
              pinnedComponents={pinnedComponents}
              savedConfigurations={savedConfigurations}
              theme={theme}
              feedbackLog={feedbackLog}
              onSelectPreferredLayout={handleSelectPreferredLayout}
              onToggleAdaptation={handleToggleAdaptation}
              onToggleTheme={handleToggleTheme}
              onTogglePinComponent={handleTogglePinComponent}
              onSaveConfiguration={handleSaveConfiguration}
              onApplySavedConfiguration={handleApplySavedConfiguration}
              onFeedbackVote={handleFeedbackVote}
              onFeedbackMessage={handleFeedbackMessage}
              onSwitchTask={(prompt) => handleSelectSample(prompt)}
              onReset={handleReset}
            />
          )}

          {activePage === 'about' && (
            <>
              <ProblemSection />
              <ChallengeSection />
              <TransformationSection
                activeBlueprint={activeBlueprint}
                onLaunchIntent={(id) => handleLaunchIntentById(id, true)}
              />
              <CapabilitiesSection />
            </>
          )}
        </main>

        <Footer onNavigatePage={(page) => navigateToPage(page)} />
      </div>
    </ErrorBoundary>
  );
}
