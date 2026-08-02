import React from 'react';
import { Car, AlertTriangle, ShieldCheck, Activity } from 'lucide-react';
import { GlassCard, Badge } from '../components/ui';
import { CityMap } from '../components/map/CityMap';
import { useCityData } from '../context/CityDataContext';

export const TrafficMonitoringPage: React.FC = () => {
  const { mapMarkers } = useCityData();
  const trafficMarkers = mapMarkers.filter(m => m.type === 'Traffic');

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-2xl border border-outline-variant/30 flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white">Smart Traffic Telemetry</h1>
          <p className="text-sm text-gray-400 mt-1">Real-time signal synchronization & congestion heatmaps.</p>
        </div>
        <Badge variant="secondary">AI SIGNAL CONTROL</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CityMap markers={trafficMarkers} className="h-[500px]" />
        </div>
        <GlassCard className="space-y-4">
          <h3 className="font-bold text-white text-lg">Active Junction Status</h3>
          <div className="space-y-3 text-xs">
            <div className="p-3 glass-panel rounded-lg">
              <p className="font-bold text-white">Central Junction #4</p>
              <p className="text-amber-400 font-mono mt-1">Congestion: 84% (Spike)</p>
            </div>
            <div className="p-3 glass-panel rounded-lg">
              <p className="font-bold text-white">North Avenue Flyover</p>
              <p className="text-emerald-400 font-mono mt-1">Congestion: 32% (Smooth)</p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
