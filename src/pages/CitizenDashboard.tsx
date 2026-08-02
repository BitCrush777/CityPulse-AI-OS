import React from 'react';
import { Users, AlertTriangle, FileText, CheckCircle, MapPin, CloudRain, Bell } from 'lucide-react';
import { GlassCard, Button, Badge } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useCityData } from '../context/CityDataContext';

export const CitizenDashboard: React.FC = () => {
  const { user } = useAuth();
  const { complaints, cityHealthScore } = useCityData();

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-2xl border border-outline-variant/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white">Welcome, {user?.displayName || 'Citizen'}</h1>
          <p className="text-sm text-gray-400 mt-1">
            Citizen Smart Portal - Real-time city alerts, report issues, and AI assistant.
          </p>
        </div>
        <Badge variant="primary">CITIZEN PORTAL</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400">Reported Issues</span>
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <p className="text-3xl font-extrabold text-white font-mono">{complaints.length}</p>
          <p className="text-xs text-gray-400">2 currently in progress</p>
        </GlassCard>

        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400">City Health Index</span>
            <CheckCircle className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="text-3xl font-extrabold text-emerald-400 font-mono">{cityHealthScore} / 100</p>
          <p className="text-xs text-gray-400">Normal grid operations</p>
        </GlassCard>

        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400">Active Weather Alert</span>
            <CloudRain className="w-5 h-5 text-cyan-400" />
          </div>
          <p className="text-xl font-bold text-white">Light Rain Expected</p>
          <p className="text-xs text-gray-400">Sector 4 drainage pumps operational</p>
        </GlassCard>
      </div>
    </div>
  );
};
