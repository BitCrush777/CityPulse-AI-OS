import React from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';
import { GlassCard } from '../components/ui';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto py-4">
      <GlassCard className="p-8 space-y-6">
        <h1 className="text-3xl font-extrabold text-white">About CityPulse AI OS</h1>
        <p className="text-gray-300 leading-relaxed">
          CityPulse AI is an enterprise-grade Smart City Command Platform built to unify urban telemetry, traffic signals, flood hydro-sensors, public complaint lifecycles, and first-responder emergency dispatches.
        </p>
      </GlassCard>
    </div>
  );
};

export const FeaturesPage: React.FC = () => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto py-4">
      <GlassCard className="p-8 space-y-6">
        <h1 className="text-3xl font-extrabold text-white">CityPulse Features Suite</h1>
        <p className="text-gray-300">
          Powered by React 19, Vite, Tailwind CSS, Leaflet OpenStreetMap, Recharts, and NVIDIA AI.
        </p>
      </GlassCard>
    </div>
  );
};

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4 text-center">
      <h1 className="text-6xl font-extrabold text-secondary font-mono">404</h1>
      <h2 className="text-2xl font-bold text-white">Command Center Signal Lost</h2>
      <p className="text-sm text-gray-400">The sector page you are looking for does not exist in the city grid.</p>
    </div>
  );
};
