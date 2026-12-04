# WebMorph — Interfaces That Reconfigure Around User Intent

Full-stack intent-adaptive intelligence dashboard built with **React 18 + Vite + Recharts + Lucide** (frontend) and **Node.js + Express + Prisma + SQLite + PDFKit** (backend). WebMorph detects a user's natural-language objective, selects and prioritizes approved components from a reusable registry, dynamically restructures layouts and navigation, persists tasks/preferences/saved configurations/feedback in SQLite, tracks live usage analytics, and generates downloadable CSV & PDF reports.

> **Disclaimer:** All transaction records, CPU/memory/network telemetry, alerts, and operational reports displayed in WebMorph are simulated **DEMO DATA** for demonstration purposes only—they do not represent real bank transactions or live production servers.

---

## Project Structure

```text
.
├── index.html
├── package.json
├── vite.config.js               # Proxies /api -> http://127.0.0.1:5000
├── README.md
├── src/                         # React frontend
│   ├── components/
│   │   ├── dashboards/          # Task-specific morphed views
│   │   ├── ActivityHistoryPage.jsx
│   │   ├── AnalyticsPage.jsx
│   │   ├── CapabilitiesSection.jsx
│   │   ├── ChallengeSection.jsx
│   │   ├── DemoModeBar.jsx      # Guided 10-step Hackathon Demo Mode
│   │   ├── DemoSection.jsx      # Live Workspace + 5-step morph pipeline + Why This Layout
│   │   ├── ErrorBoundary.jsx
│   │   ├── FeedbackSection.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   ├── LandingDetailsSection.jsx
│   │   ├── Navbar.jsx
│   │   ├── PersonalizationPage.jsx
│   │   ├── ProblemSection.jsx
│   │   └── TransformationSection.jsx
│   ├── data/demoData.js
│   ├── registry/componentRegistry.js  # Approved Component Registry
│   ├── services/api.js                # REST API client
│   ├── utils/intentEngine.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
└── server/                      # Express + Prisma + SQLite backend
    ├── .env.example
    ├── package.json
    ├── prisma/
    │   ├── migrations/
    │   └── schema.prisma        # UserTask, UserPreference, Feedback, ActivityHistory, DashboardLayout, UserSavedConfiguration
    ├── tests/
    │   └── api.test.mjs         # Automated intent & API integration tests
    └── src/
        ├── config/
        │   ├── env.js
        │   └── prisma.js
        ├── controllers/
        ├── middleware/
        ├── routes/
        ├── services/
        │   ├── dashboardConfigService.js
        │   ├── dashboardDataService.js
        │   ├── intentDetectionService.js
        │   └── reportService.js
        ├── utils/ApiError.js
        ├── app.js
        └── server.js
```

---

## Installation & Setup

### 1. Install Frontend Dependencies
From the project root:
```bash
npm install
```

### 2. Install Backend Dependencies & Initialize SQLite Database
From `server/`:
```bash
cd server
npm install
cp .env.example .env   # On Windows PowerShell: Copy-Item .env.example .env
npx prisma generate
npx prisma migrate dev --name init
```

---

## Running Both Servers & Tests

**Single-Command Startup (Frontend + Backend Together):**
```bash
npm run dev:all
```
On Windows PowerShell (if `.ps1` scripts are restricted):
```powershell
npm.cmd run dev:all
```
Or double-click `Launch WebMorph.bat` to open both servers and launch `http://127.0.0.1:5173`.

Alternatively, open two terminals from the project root:

**Terminal 1 — Start Express Backend (`http://127.0.0.1:5000`):**
```bash
cd server
npm run dev
```

**Terminal 2 — Start React Frontend (`http://127.0.0.1:5173`):**
```bash
npm run dev
```

**Run Automated Backend Tests:**
```bash
cd server
npm test
```

---

## REST API Documentation

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Verifies Express server and SQLite database connectivity |
| `POST` | `/api/intent/detect` | Classifies `{ input }` into `TRANSACTIONS`, `SYSTEM_HEALTH`, `PERFORMANCE_REPORT`, `URGENT_ISSUES`, `ACTIVITY_ANALYSIS`, returning confidence, alternatives, components, recommended actions, and suggestions if unclear |
| `POST` | `/api/dashboard/transform` | Returns structured layout configuration, ordering, priorities, "Why This Layout?" explanations, navigation, and records a `DashboardLayout` snapshot |
| `GET` | `/api/dashboard/transactions` | Returns simulated transaction stats, failed/successful transactions, root causes, events, and resolutions |
| `GET` | `/api/dashboard/system-health` | Returns simulated CPU, memory, network, active alerts, and server performance telemetry |
| `GET` | `/api/dashboard/performance` | Returns simulated performance overview, KPIs, trend charts, and historical comparisons |
| `GET` | `/api/dashboard/urgent-issues` | Returns simulated critical alerts, high-priority issues, warnings, incident timeline, and recommended actions |
| `GET` | `/api/dashboard/activity` | Returns simulated activity stream, velocity chart, top actors, and behavioral anomalies |
| `POST` | `/api/tasks` | Saves `{ userInput, detectedIntent, confidence }` in `UserTask` |
| `GET` | `/api/tasks` | Retrieves recent `UserTask` and `ActivityHistory` records |
| `POST` | `/api/feedback` | Stores `{ selectedIntent, rating, feedbackMessage }` in `Feedback` |
| `GET` | `/api/feedback` | Retrieves stored `Feedback` records |
| `GET` | `/api/preferences` | Retrieves persisted `UserPreference` (`preferredLayout`, `displaySettings`, `pinnedComponents`) |
| `POST` | `/api/preferences` | Updates persisted `UserPreference` |
| `POST` | `/api/layouts/save` | Saves a named `UserSavedConfiguration` preset in SQLite |
| `GET` | `/api/layouts` | Retrieves saved configurations and recent `DashboardLayout` snapshots |
| `GET` | `/api/analytics` | Aggregates live SQLite counts: frequent intents, transformation totals, component usage, feedback breakdown, and recent tasks |
| `POST` | `/api/reports/generate` | Generates and downloads real **CSV** or **PDF** (or JSON/Markdown) reports from backend data |
| `GET` | `/api/reports/download` | Direct download endpoint (`?intent=PERFORMANCE_REPORT&format=csv\|pdf`) |
