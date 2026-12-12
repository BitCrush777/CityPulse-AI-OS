# CityPulse AI OS

**A smart-city command-center prototype with simulated municipal telemetry, a live Leaflet/GPS map, Firebase authentication, and an NVIDIA NIM chat proxy.**

[![React](https://img.shields.io/badge/React-19.2.8-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.2.0-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.19-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-12.17-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/)

[Live deployment](https://citypulse-ai-os.onrender.com/) · Built as an ideathon prototype

> **Status:** frontend-heavy prototype. The municipal readings are seeded demo data, not live city feeds. The live chat endpoint currently returns `410 Gone` because its NVIDIA model was retired on 26 August 2026. The SPA also returns `404` when a route is refreshed. See [Live deployment](#live-deployment) and [Scope and limitations](#scope-and-limitations).

## Overview

CityPulse AI OS is a React single-page application that presents a municipal command center and citizen portal in one interface: KPI cards, Recharts telemetry, a Leaflet/OpenStreetMap view, complaint tracking, emergency dispatch controls, and an NVIDIA NIM chat workspace.

Firebase provides email/password authentication and stores user profiles in Firestore. City data is not backed by a database: complaints live in `localStorage`, the map starts from seeded markers, and the dashboard's telemetry is generated in the browser on a five-second timer. The Express server serves the Vite build and proxies chat requests to NVIDIA; it does not expose a city-data API.

The result is a polished UI prototype of a municipal operations product, not a production dispatch or emergency system.

## Features

- **Command-center dashboard.** Four KPI cards (city health, traffic, complaints, emergencies), six infrastructure telemetry tiles, a Recharts trend chart, an AI-insight panel, an activity feed, and an emergency console. Traffic, waste, hospital occupancy, and power figures update on a five-second interval from local random ranges; city health is derived from the current complaint and emergency arrays. Dispatch buttons increment the unit count in memory only.

- **Leaflet map with browser GPS.** OpenStreetMap/CARTO tiles, seeded markers for traffic, waste, flood, emergency, hospitals, police, and fire stations, plus marker filters. The browser Geolocation API drives a live position marker, accuracy circle, and travel polyline. Fixes are smoothed with an exponential moving average; after the first fix, updates worse than 100 m accuracy are dropped, and the path grows only after 2 m of movement. The view falls back to central Bengaluru when permission is unavailable.

- **Locally persisted complaint portal.** File a complaint with title, description, category, priority, and location. New complaints are written to the `citypulse_complaints` localStorage key, rendered in the grid, and inserted into the session's map markers; status can be changed to Resolved. The form uses fixed default coordinates and a hard-coded image URL, so it is not a real geocoding or photo-upload flow.

- **Firebase auth and role-aware navigation.** Email/password login, registration, password reset, profile updates, and a Firestore `users` document per account. Registration offers Citizen, Government Officer, and City Admin personas, and the navbar can switch between Citizen and Officer views. This is role-aware UI, not enforced authorization: protected routes require a session, but route-level `allowedRoles` is unused and any registrant can select City Admin.

- **NVIDIA NIM chat workspace.** Session-based chat with markdown rendering, suggested prompts, context injection from the current complaint and emergency counts, speech synthesis, and Markdown/PDF export. Messages persist in `citypulse_ai_sessions` in localStorage. The server proxies to NVIDIA NIM (`meta/llama-3.1-70b-instruct`), which returned `410 Gone` during this audit. The microphone button inserts a canned prompt instead of performing speech recognition, and attachments store metadata only.

## Tech Stack

| Layer | Implementation |
| --- | --- |
| UI | React 19.2.8, TypeScript 6.0.3, Vite 8.2.0, React Router 7.18.2 |
| Styling | Tailwind CSS 3.4.19, Framer Motion 12.43, lucide-react 1.28 |
| Maps and charts | Leaflet 1.9.4, react-leaflet 5.0.0, Recharts 3.10.1 |
| Auth | Firebase 12.17 Authentication and Firestore |
| AI proxy | Express 5.2.1, NVIDIA NIM chat completions |
| Export | react-markdown 10.1, remark-gfm 4.0, jsPDF 4.2.1 |
| Lint and build | Oxlint 1.76, `tsc -b`, Vite/Rolldown |
| Audit runtime | Node.js 24.18.0, npm 11.16.0 |

The installed versions above come from `npm ls --depth=0`; `package.json` declares compatible ranges rather than exact pins.

## Architecture

```text
Browser
├─ React 19 + React Router 7
│  ├─ AuthProvider        Firebase Auth + Firestore users
│  ├─ CityDataProvider    seeded arrays + localStorage complaints
│  ├─ ThemeProvider       dark/light preference
│  └─ pages               dashboard, map, complaints, AI, analytics...
└─ fetch /api/chat
      │
Express server (server/index.js)
├─ static dist/           Vite production build
├─ GET  /api/health       status + NVIDIA key flag
├─ POST /api/chat         NVIDIA NIM chat completions
├─ POST /api/ai/chat      307 redirect to /api/chat
└─ GET  /{0,}             SPA fallback (matches only `/` under Express 5)
```

The NVIDIA key stays on the Express process and is never sent to the browser. There is no database for city data; the only server-side persistence is Firebase Auth and the Firestore `users` collection.

### HTTP API

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Return server status, whether an NVIDIA key is configured, and a timestamp |
| `POST` | `/api/chat` | Proxy `message`, `history`, and `conversationId` to NVIDIA NIM and return `reply`, usage, model, and latency |
| `POST` | `/api/ai/chat` | Legacy route; responds with a `307` redirect to `/api/chat` |

The live health check reports `nvidiaKeyConfigured: true`, yet chat still fails because the configured model is retired. The key is present; the model ID is not usable.

### State and persistence

| Data | Storage |
| --- | --- |
| Accounts and profiles | Firebase Auth + Firestore `users` |
| Complaints | `localStorage` key `citypulse_complaints` |
| Chat sessions | `localStorage` key `citypulse_ai_sessions` |
| Theme | `localStorage` key `citypulse_theme` |
| Emergencies and map markers | In-memory seeded state, reset on reload |

## Repository Structure

```text
CityPulse-AI-OS/
├─ src/
│  ├─ pages/               Home, dashboards, portal, AI, analytics, auth
│  ├─ components/
│  │  ├─ auth/             ProtectedRoute and PublicOnlyRoute
│  │  ├─ layout/           Navbar, sidebar, app shell
│  │  ├─ map/              Leaflet map, GPS HUD, marker filters
│  │  └─ ui/               Glass cards, badges, buttons, motion primitives
│  ├─ context/             Auth, city data, theme
│  ├─ services/            Firebase, NVIDIA client, mock city data
│  ├─ hooks/               useGeolocation
│  ├─ types/               Domain and chat types
│  ├─ utils/               Markdown/PDF chat export
│  ├─ App.tsx
│  └─ main.tsx
├─ server/
│  └─ index.js             Express static server and chat proxy
├─ public/                 Favicon and icon sprite
├─ index.html
├─ .env.example
├─ package.json
└─ README.md
```

## Getting Started

### Prerequisites

- Node.js and npm. The audit used Node.js 24.18.0 and npm 11.16.0.
- Git.
- A Firebase project with email/password authentication enabled, if you want to test accounts.
- An NVIDIA API key, if you want to exercise the chat proxy.

### Install

```bash
git clone https://github.com/BitCrush777/CityPulse-AI-OS.git
cd CityPulse-AI-OS
npm install
```

`npm install` completed without `--legacy-peer-deps`.

### Configure the environment

```bash
cp .env.example .env
```

On Windows PowerShell, use `Copy-Item .env.example .env`.

Set at least:

```env
NVIDIA_API_KEY=nvapi-your_nvidia_api_key
PORT=5000
```

The Firebase variables in `.env.example` are optional because `src/services/firebase.ts` contains fallback project values. For a real deployment, create your own Firebase project and set `VITE_FIREBASE_*` rather than relying on the checked-in fallback.

### Run the full application

The Express server serves `dist/`, so build before starting:

```bash
npm run build
npm start
```

Open `http://localhost:5000`.

This is the only verified way to run the app and chat proxy on one origin. `npm start` was tested locally: `/` and `/api/health` returned `200`, and `/api/chat` correctly returned `401` when no NVIDIA key was configured.

### Run the frontend in development

```bash
npm run dev
```

Open `http://localhost:5173`. Vite serves the React app, but `vite.config.ts` has no `/api` proxy, so chat requests go to the Vite dev server and fail. Use the production server for chat, or add a development proxy.

### Create an account

Register at `/register` and choose a persona. The prefilled Officer demo credentials on the login screen were rejected during the audit with Firebase `auth/invalid-credential`; create a new account instead of relying on the login shortcuts.

### Verification

```bash
npm run lint
npm run build
```

`npm run build` completed successfully. `npm run lint` completed with 0 errors and 93 warnings, mostly unused imports and variables. There is no `test` script, test directory, or GitHub Actions workflow.

## Live Deployment

The Render deployment is reachable at **https://citypulse-ai-os.onrender.com/**.

| Check | Result on 12 December 2026 |
| --- | --- |
| `GET /` | `200`; the React landing page renders with no console errors |
| `GET /api/health` | `200`; `nvidiaKeyConfigured: true` |
| `POST /api/chat` | `410 Gone`; `meta/llama-3.1-70b-instruct` reached end of life on 26 August 2026 |
| `GET /features` directly | `404 Cannot GET /features`; client-side navigation from `/` works |
| `GET /login` directly | `404`; refreshing any SPA route fails the same way |
| Login with the prefilled Officer demo | `auth/invalid-credential` |

The routing failure comes from the Express 5 fallback `app.get('/{0,}')`, which matches `/` but not nested paths. The frontend routes work while navigating in the browser; a refresh or shared link hits the server and returns a 404.

### Media

No screenshots or GIFs are committed to the repository. The live root is the only visual reference.

## Scope and Limitations

- **The city data is demo data.** The dashboard, analytics, traffic, waste, flood, and citizen summary screens use seeded arrays, hard-coded values, and local random updates. The landing page's sensor counts, resolution time, and health score are marketing content, not measured telemetry. Do not use this project for real dispatch or public-safety decisions.

- **Only part of the product is interactive.** The map, geolocation, complaint persistence, Firebase auth wiring, and chat proxy are functional code paths. Analytics, traffic, waste, flood, and settings are presentation screens with little or no live data. Emergency dispatch only increments a number in memory.

- **Authentication is not authorization.** Registration lets the client choose `City Admin`; `ProtectedRoute` checks for a session but no route passes `allowedRoles`; Firestore security rules and server-side role provisioning are not included. Treat the personas as a UI demo, not access control.

- **The live AI assistant is broken.** NVIDIA retired the configured model on 26 August 2026, so `/api/chat` returns 410. Update the model ID in `server/index.js`, verify it against the current NVIDIA catalog, and change the hard-coded model label in the chat UI before advertising the assistant as working. The chat "streaming" is a client-side word-by-word reveal of a completed response, not token streaming.

- **Some controls are illustrative.** The microphone inserts a fixed prompt; attachments record name, size, and type without uploading file contents; the complaint photo is a fixed Unsplash URL; coordinates are not selected on a map.

- **The SPA fallback and dev proxy need fixes.** Express 5 needs a catch-all such as `app.get('/*splat', ...)` or a final `app.use(...)` handler. Vite needs a proxy for `/api` if chat is expected in development.

- **The project lacks production safeguards.** There are no automated tests, no CI, no license file, and no rate limiting or input validation on the chat endpoint. The production bundle produces a Vite chunk-size warning (main JS about 812 kB), and lint reports 93 warnings.

- **The map requests geolocation on mount.** Decline the browser prompt if you do not want to share a location. The app falls back to Bengaluru coordinates.

## Author & License

Built by **Sai Darshan** ([BitCrush777](https://github.com/BitCrush777)) as an ideathon prototype.

No license file is included. Add a license before redistributing or reusing the code.
