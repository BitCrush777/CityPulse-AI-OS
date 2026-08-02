import React from 'react';
import { Settings, Cpu, Shield, Key } from 'lucide-react';
import { GlassCard, Badge } from '../components/ui';

export const SettingsPage: React.FC = () => {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <GlassCard className="p-8 space-y-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-secondary" /> Platform System Settings
        </h1>

        <div className="space-y-4 text-xs">
          <div className="p-4 glass-panel rounded-xl flex items-center justify-between">
            <div>
              <p className="font-bold text-white">NVIDIA NIM API Key Status</p>
              <p className="text-gray-400">Environment variable VITE_NVIDIA_API_KEY</p>
            </div>
            <Badge variant="tertiary">CONFIGURED IN .ENV</Badge>
          </div>

          <div className="p-4 glass-panel rounded-xl flex items-center justify-between">
            <div>
              <p className="font-bold text-white">Firebase Auth & Firestore</p>
              <p className="text-gray-400">Connected to citypulse-ai.firebaseapp.com</p>
            </div>
            <Badge variant="primary">ACTIVE</Badge>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};
