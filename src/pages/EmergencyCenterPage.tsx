import React from 'react';
import { ShieldAlert, PhoneCall } from 'lucide-react';
import { GlassCard, Badge, Button } from '../components/ui';
import { useCityData } from '../context/CityDataContext';

export const EmergencyCenterPage: React.FC = () => {
  const { emergencies, dispatchEmergency } = useCityData();

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-2xl border border-outline-variant/30 flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white">Emergency Incident Response HQ</h1>
          <p className="text-sm text-gray-400 mt-1">First Responder Dispatching & Hotline Center.</p>
        </div>
        <Badge variant="error">CRITICAL RESPONSE UNIT</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {emergencies.map(e => (
          <GlassCard key={e.id} className="space-y-3 border-l-4 border-l-red-500">
            <div className="flex items-center justify-between">
              <span className="font-bold text-red-400 text-lg">{e.type} ({e.severity})</span>
              <Badge variant="error">{e.status}</Badge>
            </div>
            <p className="text-sm text-white font-semibold">{e.location}</p>
            <p className="text-xs text-gray-400">Timestamp: {e.timestamp} | Units: {e.unitsDispatched}</p>
            <Button variant="danger" size="sm" onClick={() => dispatchEmergency(e.id)}>
              <ShieldAlert className="w-4 h-4" /> Dispatch Additional Unit
            </Button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};
