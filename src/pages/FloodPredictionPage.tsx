import React from 'react';
import { CloudRain, AlertTriangle } from 'lucide-react';
import { GlassCard, Badge } from '../components/ui';

export const FloodPredictionPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-2xl border border-outline-variant/30 flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white">AI Hydro-Flood Early Warning</h1>
          <p className="text-sm text-gray-400 mt-1">Predictive rainfall modeling & river level telemetry.</p>
        </div>
        <Badge variant="secondary">HYDRO SENSOR GRID</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard className="space-y-3">
          <CloudRain className="w-6 h-6 text-cyan-400" />
          <h3 className="font-bold text-white text-lg">River Station 4 Sensor</h3>
          <p className="text-3xl font-extrabold text-amber-400 font-mono">3.4 Meters</p>
          <p className="text-xs text-gray-400">Max threshold: 4.5 meters (Watch Level)</p>
        </GlassCard>

        <GlassCard className="space-y-3">
          <AlertTriangle className="w-6 h-6 text-emerald-400" />
          <h3 className="font-bold text-white text-lg">Automated Pump Grid</h3>
          <p className="text-3xl font-extrabold text-emerald-400 font-mono">Pumps 1-4 Active</p>
          <p className="text-xs text-gray-400">Operating at 90% evacuation rate</p>
        </GlassCard>
      </div>
    </div>
  );
};
