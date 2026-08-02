# 🏙️ CityPulse AI - Smart City Management Platform

CityPulse AI is an enterprise-grade AI-powered Smart City Management Platform designed for municipal governments and citizens to monitor infrastructure, traffic, complaints, emergencies, waste management, flood prediction, and city analytics.

Designed based on the Stitch AI Command Center ("CityPulse AI OS") theme with full dark mode glassmorphism, responsive controls, interactive Leaflet OpenStreetMap, Recharts telemetry, and NVIDIA AI API integration structure.

---
Website link --- " https://citypulse-ai-os.onrender.com/ "
## 🌟 Key Features

- **Government Command Center**: Live KPI cards, City Health Score gauge, interactive Leaflet map with 9 layer toggles, active emergency dispatch console, and real-time AI recommendation matrix.
- **Citizen Portal**: Community issue submission, live status lifecycles, city alerts, weather updates.
- **Interactive Leaflet Map**: Custom markers for Traffic, Garbage, Flood, Emergencies, Streetlights, Complaints, Hospitals, Police, and Fire Stations with detailed popups.
- **NVIDIA AI Assistant**: ChatGPT-style streaming chat interface with suggested prompt pills, conversation history, speech synthesis toggle, and Markdown rendering.
- **Complaint System**: Geo-tagged complaint filing with category picker, priority, photo upload preview, and status updates stored in Firebase/state.
- **City Analytics**: Recharts area, bar, line, and pie charts.
- **Full Authentication**: Firebase Auth with role-switching persona toggling between Government Officer and Citizen.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS (v3), Framer Motion, Lucide React, Recharts, Leaflet & React Leaflet.
- **Backend**: Node.js, Express.js.
- **Database / Auth**: Firebase Authentication & Firestore.
- **AI Engine**: NVIDIA AI API (meta/llama-3.1-70b-instruct).

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 2. Installation
```bash
# Clone or open project directory
cd "d:/AI projects/ideathon  project"

# Install frontend dependencies
npm install --legacy-peer-deps
```

### 3. Environment Setup
Copy `.env.example` to `.env` in the root folder:
```bash
cp .env.example .env
```
Fill in your credentials:
```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
NVIDIA_API_KEY=nvapi-your_nvidia_api_key
```

### 4. Running the Development Server

**Frontend (Vite App):**
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

**Backend Proxy Server (Optional for live NVIDIA API):**
```bash
node server/index.js
```
Backend runs on [http://localhost:5000](http://localhost:5000).

---

## 🌐 Deployment Instructions

- **Vite Frontend**: Deploy effortlessly to Vercel, Netlify, or Firebase Hosting using `npm run build`.
- **Node Backend**: Deploy `server/index.js` to Render, Railway, or Google Cloud Run.
