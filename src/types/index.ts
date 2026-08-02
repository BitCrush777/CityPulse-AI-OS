export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: 'Infrastructure' | 'Traffic' | 'Garbage' | 'Water/Flood' | 'Emergency' | 'Streetlight' | 'Public Safety';
  location: string;
  latitude: number;
  longitude: number;
  photoUrl?: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Submitted' | 'In Review' | 'In Progress' | 'Resolved';
  createdAt: string;
  updatedAt: string;
  userEmail?: string;
  userId?: string;
}

export interface CityMetric {
  title: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  status: 'normal' | 'warning' | 'critical' | 'optimal';
  icon: string;
}

export interface EmergencyIncident {
  id: string;
  type: 'Fire' | 'Medical' | 'Police' | 'Hazardous' | 'Traffic Crash';
  severity: 'Level 1' | 'Level 2' | 'Level 3' | 'Critical';
  location: string;
  latitude: number;
  longitude: number;
  unitsDispatched: number;
  status: 'Active' | 'Dispatched' | 'On Scene' | 'Resolved';
  timestamp: string;
}

export interface TrafficSensor {
  id: string;
  junction: string;
  congestionLevel: number;
  avgSpeedKmH: number;
  activeVehicles: number;
  signalStatus: 'Green' | 'Yellow' | 'Red';
  latitude: number;
  longitude: number;
}

export interface WasteBinSensor {
  id: string;
  zone: string;
  fillLevelPercent: number;
  lastEmptied: string;
  status: 'Normal' | 'Near Full' | 'Overflow Risk';
  latitude: number;
  longitude: number;
}

export interface FloodSensor {
  id: string;
  location: string;
  waterLevelMeters: number;
  thresholdLevelMeters: number;
  riskStatus: 'Safe' | 'Watch' | 'Warning' | 'Evacuate';
  latitude: number;
  longitude: number;
}

export interface MapMarkerItem {
  id: string;
  type: 'Traffic' | 'Garbage' | 'Flood' | 'Emergency' | 'Streetlights' | 'Complaints' | 'Hospitals' | 'Police' | 'Fire Stations';
  title: string;
  description: string;
  latitude: number;
  longitude: number;
  status?: string;
  details?: Record<string, any>;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: 'Citizen' | 'Government Officer' | 'City Admin';
  department?: string;
  phoneNumber?: string;
  joinedDate: string;
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
