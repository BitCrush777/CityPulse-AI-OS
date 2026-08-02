import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Complaint, EmergencyIncident, MapMarkerItem } from '../types';
import { INITIAL_COMPLAINTS, INITIAL_EMERGENCIES, INITIAL_MAP_MARKERS } from '../services/mockData';

interface CityDataContextType {
  complaints: Complaint[];
  emergencies: EmergencyIncident[];
  mapMarkers: MapMarkerItem[];
  addComplaint: (complaint: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => Promise<void>;
  updateComplaintStatus: (id: string, status: Complaint['status']) => void;
  dispatchEmergency: (incidentId: string) => void;
  cityHealthScore: number;
}

const CityDataContext = createContext<CityDataContextType | undefined>(undefined);

export const CityDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [complaints, setComplaints] = useState<Complaint[]>(() => {
    const saved = localStorage.getItem('citypulse_complaints');
    return saved ? JSON.parse(saved) : INITIAL_COMPLAINTS;
  });

  const [emergencies, setEmergencies] = useState<EmergencyIncident[]>(INITIAL_EMERGENCIES);
  const [mapMarkers, setMapMarkers] = useState<MapMarkerItem[]>(INITIAL_MAP_MARKERS);

  useEffect(() => {
    localStorage.setItem('citypulse_complaints', JSON.stringify(complaints));
  }, [complaints]);

  const addComplaint = async (newC: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => {
    const created: Complaint = {
      ...newC,
      id: 'CMP-' + Date.now().toString().slice(-5),
      status: 'Submitted',
      createdAt: new Date().toLocaleString(),
      updatedAt: new Date().toLocaleString()
    };

    setComplaints(prev => [created, ...prev]);

    // Also place marker on map
    const newMarker: MapMarkerItem = {
      id: created.id,
      type: 'Complaints',
      title: created.title,
      description: `${created.category} (${created.priority}) - ${created.description}`,
      latitude: created.latitude,
      longitude: created.longitude,
      status: created.status
    };

    setMapMarkers(prev => [...prev, newMarker]);
  };

  const updateComplaintStatus = (id: string, status: Complaint['status']) => {
    setComplaints(prev => prev.map(c => c.id === id ? { ...c, status, updatedAt: new Date().toLocaleString() } : c));
  };

  const dispatchEmergency = (incidentId: string) => {
    setEmergencies(prev => prev.map(e => e.id === incidentId ? { ...e, unitsDispatched: e.unitsDispatched + 1, status: 'Dispatched' } : e));
  };

  // Dynamic city health score logic
  const activeCritical = complaints.filter(c => c.priority === 'Critical' && c.status !== 'Resolved').length;
  const activeEmergencies = emergencies.filter(e => e.status !== 'Resolved').length;
  const cityHealthScore = Math.max(50, 96 - (activeCritical * 4) - (activeEmergencies * 3));

  return (
    <CityDataContext.Provider value={{
      complaints,
      emergencies,
      mapMarkers,
      addComplaint,
      updateComplaintStatus,
      dispatchEmergency,
      cityHealthScore
    }}>
      {children}
    </CityDataContext.Provider>
  );
};

export const useCityData = () => {
  const context = useContext(CityDataContext);
  if (!context) {
    throw new Error('useCityData must be used within a CityDataProvider');
  }
  return context;
};
