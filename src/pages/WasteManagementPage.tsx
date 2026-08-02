import React from 'react';
import { Trash2, RefreshCw } from 'lucide-react';
import { GlassCard, Badge, Button } from '../components/ui';

export const WasteManagementPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-2xl border border-outline-variant/30 flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white">Smart Waste Logistics</h1>
          <p className="text-sm text-gray-400 mt-1">IoT Fill Level Sensors & Automated Truck Route Optimization.</p>
        </div>
        <Badge variant="tertiary">92% RECYCLING EFFICIENCY</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="space-y-3">
          <Trash2 className="w-6 h-6 text-emerald-400" />
          <h3 className="font-bold text-white">Smart Bin B-104</h3>
          <p className="text-2xl font-extrabold text-red-400 font-mono">92% Capacity</p>
          <p className="text-xs text-gray-400">Pickup dispatched to Truck #08</p>
        </GlassCard>

        <GlassCard className="space-y-3">
          <Trash2 className="w-6 h-6 text-emerald-400" />
          <h3 className="font-bold text-white">Smart Bin B-105</h3>
          <p className="text-2xl font-extrabold text-emerald-400 font-mono">45% Capacity</p>
          <p className="text-xs text-gray-400">Normal fill rate</p>
        </GlassCard>

        <GlassCard className="space-y-3">
          <Trash2 className="w-6 h-6 text-emerald-400" />
          <h3 className="font-bold text-white">Smart Bin B-106</h3>
          <p className="text-2xl font-extrabold text-emerald-400 font-mono">68% Capacity</p>
          <p className="text-xs text-gray-400">Scheduled next cycle</p>
        </GlassCard>
      </div>
    </div>
  );
};
