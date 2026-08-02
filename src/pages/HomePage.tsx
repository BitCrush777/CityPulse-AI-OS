import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Activity, 
  ShieldCheck, 
  Car, 
  Trash2, 
  CloudRain, 
  Bot, 
  ArrowRight, 
  BarChart3, 
  FileText, 
  CheckCircle2, 
  Globe2, 
  Sparkles
} from 'lucide-react';
import { 
  GlassCard, 
  Button, 
  Badge, 
  NumberTicker, 
  Marquee, 
  BorderBeam, 
  GridPattern, 
  MagicCard 
} from '../components/ui';

export const HomePage: React.FC = () => {
  const alerts = [
    "🚨 Sector 4 Traffic Congestion Alert: Signal duration increased by +15s",
    "🌧️ Hydro Sensor Alert: River Basin Station 2 steady at 3.4m",
    "♻️ Smart Waste Route #4 dispatched for Bin B-104 (92% full)",
    "⚡ Grid Health Score operating at 94/100 Optimal Telemetry"
  ];

  return (
    <div className="space-y-16 py-4 relative">
      {/* Background SVG Grid Pattern */}
      <GridPattern className="opacity-40" />

      {/* Marquee Banner for Live City Alerts */}
      <div className="rounded-xl glass-panel p-2 border border-secondary/30 bg-surface-lowest/60">
        <Marquee pauseOnHover className="[--duration:20s]">
          {alerts.map((alert, idx) => (
            <span key={idx} className="mx-6 text-xs font-mono text-cyan-300 font-medium flex items-center gap-2">
              {alert}
            </span>
          ))}
        </Marquee>
      </div>

      {/* Hero Section with Border Beam */}
      <section className="relative overflow-hidden rounded-3xl glass-panel p-8 md:p-14 border border-outline-variant/40 bg-gradient-to-br from-surface-container via-surface-container-high/80 to-surface-lowest">
        <BorderBeam size={300} duration={12} colorFrom="#03b5d3" colorTo="#2563eb" />
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/20 border border-primary-container/40 text-primary text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Smart City Management
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            CityPulse <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">AI OS</span>
          </h1>

          <p className="text-lg md:text-xl text-on-surfaceVariant leading-relaxed">
            Empowering municipal governments and citizens with real-time AI telemetry, predictive disaster alerts, automated complaint resolution, and live urban analytics.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link to="/dashboard/government">
              <Button size="lg" variant="primary" className="shadow-cyan-500/20">
                Launch Command Center
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/dashboard/citizen">
              <Button size="lg" variant="ghost">
                Citizen Portal View
              </Button>
            </Link>
          </div>
        </div>

        {/* Live Telemetry Ticker with NumberTicker Animated Counters */}
        <div className="mt-12 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-gray-400 font-mono">CITY HEALTH SCORE</p>
            <p className="text-2xl font-bold text-emerald-400 font-mono">
              <NumberTicker value={94} suffix=" / 100" />
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 font-mono">TRAFFIC FLOW INDEX</p>
            <p className="text-2xl font-bold text-amber-400 font-mono">
              <NumberTicker value={82} suffix="% OPTIMAL" />
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 font-mono">ACTIVE SENSORS</p>
            <p className="text-2xl font-bold text-cyan-400 font-mono">
              <NumberTicker value={14280} suffix=" GRID" />
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 font-mono">COMPLAINT RESOLUTION</p>
            <p className="text-2xl font-bold text-primary font-mono">
              <NumberTicker value={3} suffix=".4 HOURS" />
            </p>
          </div>
        </div>
      </section>

      {/* Module Grid Overview featuring Magic Cards */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl font-bold text-white">Comprehensive Municipal Intelligence</h2>
          <p className="text-on-surfaceVariant">
            End-to-end autonomous modules designed for high-stakes urban infrastructure management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MagicCard className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Government Command Center</h3>
            <p className="text-sm text-on-surfaceVariant">
              Full-spectrum real-time telemetry, department performance KPIs, live interactive Leaflet maps, and activity logs.
            </p>
            <Link to="/dashboard/government" className="text-sm font-semibold text-primary inline-flex items-center gap-1 hover:underline">
              Open Dashboard →
            </Link>
          </MagicCard>

          <MagicCard className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Bot className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">NVIDIA-Powered AI Assistant</h3>
            <p className="text-sm text-on-surfaceVariant">
              ChatGPT-style urban assistant with real-time response streaming, voice speech synthesis, and prompt suggestions.
            </p>
            <Link to="/ai-assistant" className="text-sm font-semibold text-secondary inline-flex items-center gap-1 hover:underline">
              Chat with AI →
            </Link>
          </MagicCard>

          <MagicCard className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Public Complaints Portal</h3>
            <p className="text-sm text-on-surfaceVariant">
              Geo-tagged citizen issue reporting with photo upload previews, priority routing, and lifecycle progress tracking.
            </p>
            <Link to="/complaints" className="text-sm font-semibold text-purple-400 inline-flex items-center gap-1 hover:underline">
              Submit Complaint →
            </Link>
          </MagicCard>
        </div>
      </section>
    </div>
  );
};
