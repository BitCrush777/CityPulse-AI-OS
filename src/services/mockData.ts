import type { Complaint, EmergencyIncident, MapMarkerItem } from '../types';

export const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: 'CMP-2026-891',
    title: 'Water Pipeline Leakage near Central Metro',
    description: 'High pressure water pipe leaking heavily causing road flooding and traffic blockage.',
    category: 'Water/Flood',
    location: 'Central Metro Station Gate 3',
    latitude: 12.9716,
    longitude: 77.5946,
    priority: 'High',
    status: 'In Progress',
    createdAt: '2026-08-02 14:30',
    updatedAt: '2026-08-02 15:10',
    userEmail: 'citizen.alex@citypulse.ai'
  },
  {
    id: 'CMP-2026-892',
    title: 'Overflowing Smart Bin in Sector 4 Park',
    description: 'Waste bin B-84 has passed capacity limit and waste is spilling over pathway.',
    category: 'Garbage',
    location: 'Sector 4 Community Park East',
    latitude: 12.9789,
    longitude: 77.6012,
    priority: 'Medium',
    status: 'Submitted',
    createdAt: '2026-08-02 16:15',
    updatedAt: '2026-08-02 16:15',
    userEmail: 'sarah.m@citypulse.ai'
  },
  {
    id: 'CMP-2026-893',
    title: 'Main Street Traffic Signal Failure',
    description: 'Traffic lights stuck on blinking yellow causing intersection gridlock.',
    category: 'Traffic',
    location: 'Main Street & 5th Avenue Crossing',
    latitude: 12.9654,
    longitude: 77.5890,
    priority: 'Critical',
    status: 'In Review',
    createdAt: '2026-08-02 17:00',
    updatedAt: '2026-08-02 17:05',
    userEmail: 'david.k@citypulse.ai'
  },
  {
    id: 'CMP-2026-894',
    title: 'Streetlights Outage along Outer Ring Road',
    description: 'Continuous stretch of 12 streetlights non-functional creating hazard for night commuters.',
    category: 'Streetlight',
    location: 'Outer Ring Road Flyover Km 14',
    latitude: 12.9820,
    longitude: 77.6200,
    priority: 'Medium',
    status: 'Resolved',
    createdAt: '2026-08-01 21:00',
    updatedAt: '2026-08-02 11:20',
    userEmail: 'priya.s@citypulse.ai'
  }
];

export const INITIAL_EMERGENCIES: EmergencyIncident[] = [
  {
    id: 'EMG-102',
    type: 'Fire',
    severity: 'Critical',
    location: 'Industrial Estate Unit 9',
    latitude: 12.9680,
    longitude: 77.6100,
    unitsDispatched: 4,
    status: 'On Scene',
    timestamp: '18:12:05'
  },
  {
    id: 'EMG-103',
    type: 'Traffic Crash',
    severity: 'Level 2',
    location: 'North Highway Exit 4',
    latitude: 12.9880,
    longitude: 77.5900,
    unitsDispatched: 2,
    status: 'Dispatched',
    timestamp: '18:25:30'
  },
  {
    id: 'EMG-104',
    type: 'Medical',
    severity: 'Level 1',
    location: 'Civic Plaza Mall Entrance',
    latitude: 12.9730,
    longitude: 77.6040,
    unitsDispatched: 1,
    status: 'Active',
    timestamp: '18:38:10'
  }
];

export const INITIAL_MAP_MARKERS: MapMarkerItem[] = [
  { id: 'm1', type: 'Traffic', title: 'Central Junction', description: 'Congestion Level: 84% - Heavy traffic', latitude: 12.9716, longitude: 77.5946, status: 'Heavy' },
  { id: 'm2', type: 'Traffic', title: 'North Avenue Crossing', description: 'Congestion Level: 32% - Flowing smooth', latitude: 12.9850, longitude: 77.6000, status: 'Smooth' },
  { id: 'm3', type: 'Garbage', title: 'Smart Bin B-104', description: 'Fill Level: 92% (Overflow Warning)', latitude: 12.9789, longitude: 77.6012, status: 'Near Full' },
  { id: 'm4', type: 'Flood', title: 'River Basin Station 2', description: 'Water Level: 3.2m / Max 4.5m', latitude: 12.9650, longitude: 77.5800, status: 'Watch' },
  { id: 'm5', type: 'Emergency', title: 'Industrial Fire Incident', description: '4 Fire Tenders dispatched', latitude: 12.9680, longitude: 77.6100, status: 'Critical' },
  { id: 'm6', type: 'Hospitals', title: 'City Central Hospital', description: 'Emergency Beds Available: 18', latitude: 12.9760, longitude: 77.5920, status: 'Open' },
  { id: 'm7', type: 'Police', title: 'Central Precinct HQ', description: 'Active Patrol Units: 14', latitude: 12.9700, longitude: 77.6050, status: 'Active' },
  { id: 'm8', type: 'Fire Stations', title: 'Station 7 Command', description: 'Available Response Vehicles: 6', latitude: 12.9640, longitude: 77.6150, status: 'Ready' },
];
