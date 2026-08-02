import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { MapMarkerItem } from '../../types';
import { useGeolocation } from '../../hooks/useGeolocation';
import type { GPSPosition } from '../../hooks/useGeolocation';
import { 
  Navigation, 
  Compass, 
  ShieldAlert, 
  RotateCcw, 
  AlertTriangle, 
  CheckCircle2, 
  Radio, 
  Layers,
  Activity
} from 'lucide-react';
import { GlassCard, Button, Badge } from '../ui';

// Custom User Live Location Pulsing Icon
const createUserLiveIcon = (heading: number | null) => {
  return L.divIcon({
    className: 'live-user-marker',
    html: `
      <div style="position: relative; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;">
        <div style="
          position: absolute;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(37, 99, 235, 0.4);
          animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        "></div>
        <div style="
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #2563eb;
          border: 3px solid white;
          box-shadow: 0 0 15px #2563eb;
          transform: rotate(${heading || 0}deg);
        "></div>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });
};

const createCustomIcon = (type: MapMarkerItem['type']) => {
  let color = '#2563eb';
  let symbol = '📍';

  switch (type) {
    case 'Traffic': color = '#eab308'; symbol = '🚗'; break;
    case 'Garbage': color = '#10b981'; symbol = '♻️'; break;
    case 'Flood': color = '#06b6d4'; symbol = '🌊'; break;
    case 'Emergency': color = '#ef4444'; symbol = '🚨'; break;
    case 'Streetlights': color = '#f59e0b'; symbol = '💡'; break;
    case 'Complaints': color = '#8b5cf6'; symbol = '📋'; break;
    case 'Hospitals': color = '#ec4899'; symbol = '🏥'; break;
    case 'Police': color = '#3b82f6'; symbol = '🛡️'; break;
    case 'Fire Stations': color = '#f97316'; symbol = '🚒'; break;
  }

  return L.divIcon({
    className: 'custom-map-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 12px ${color};
        border: 2px solid white;
        font-size: 15px;
      ">
        ${symbol}
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

// Component to handle auto-centering the map view on GPS updates
const AutoCenterMap = ({ position, followMe }: { position: GPSPosition | null; followMe: boolean }) => {
  const map = useMap();
  useEffect(() => {
    if (position && followMe) {
      map.flyTo([position.latitude, position.longitude], map.getZoom(), {
        animate: true,
        duration: 1.0
      });
    }
  }, [position, followMe, map]);
  return null;
};

interface CityMapProps {
  markers?: MapMarkerItem[];
  activeFilter?: string;
  className?: string;
}

export const CityMap: React.FC<CityMapProps> = ({
  markers = [],
  activeFilter = 'All',
  className = 'h-[550px]'
}) => {
  const { position, permissionState, isTracking, error, pathHistory, startTracking, stopTracking } = useGeolocation();
  const [followMe, setFollowMe] = useState(true);
  const [showDebug, setShowDebug] = useState(true);

  // Default fallback ONLY when GPS permission is denied or unavailable
  const fallbackCenter: [number, number] = [12.9716, 77.5946];
  const mapCenter: [number, number] = position
    ? [position.latitude, position.longitude]
    : fallbackCenter;

  const filteredMarkers = activeFilter === 'All'
    ? markers
    : markers.filter((m) => m.type === activeFilter);

  return (
    <div className="space-y-4">
      {/* GPS Status HUD Header */}
      <div className="glass-panel p-3.5 rounded-xl flex flex-wrap items-center justify-between gap-3 border border-outline-variant/30 text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Radio className={`w-4 h-4 ${isTracking ? 'text-emerald-400 animate-pulse' : 'text-gray-400'}`} />
            <span className="font-bold text-white uppercase font-mono">
              GPS Status: {isTracking ? 'Active Live Tracking' : 'Paused / Standby'}
            </span>
          </div>

          <Badge variant={permissionState === 'granted' ? 'tertiary' : permissionState === 'denied' ? 'error' : 'primary'}>
            Permission: {permissionState.toUpperCase()}
          </Badge>

          {!position && (
            <span className="text-[11px] text-amber-400 italic font-mono">
              [Fallback Location Active - Awaiting GPS Lock]
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={followMe ? 'primary' : 'ghost'}
            onClick={() => setFollowMe(!followMe)}
            className="text-xs py-1 px-2.5"
          >
            <Compass className="w-3.5 h-3.5" /> Follow Me Mode: {followMe ? 'ON' : 'OFF'}
          </Button>

          {isTracking ? (
            <Button size="sm" variant="danger" onClick={stopTracking} className="text-xs py-1 px-2.5">
              Stop GPS
            </Button>
          ) : (
            <Button size="sm" variant="primary" onClick={startTracking} className="text-xs py-1 px-2.5">
              <Navigation className="w-3.5 h-3.5" /> Retry GPS Permission
            </Button>
          )}

          <Button size="sm" variant="ghost" onClick={() => setShowDebug(!showDebug)} className="text-[11px] py-1 px-2">
            Debug HUD
          </Button>
        </div>
      </div>

      {/* Permission Denied Alert Banner */}
      {error && (
        <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
          <Button size="sm" variant="danger" onClick={startTracking} className="text-[11px] py-0.5 px-2">
            Grant Access
          </Button>
        </div>
      )}

      {/* Main Leaflet Map Container */}
      <div className={`relative w-full rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/30 ${className}`}>
        <MapContainer
          center={mapCenter}
          zoom={15}
          scrollWheelZoom={true}
          className="w-full h-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />

          <AutoCenterMap position={position} followMe={followMe} />

          {/* User Live GPS Marker & Accuracy Buffer Circle */}
          {position && (
            <>
              <Marker
                position={[position.latitude, position.longitude]}
                icon={createUserLiveIcon(position.heading)}
              >
                <Popup>
                  <div className="p-1 min-w-[200px]">
                    <span className="text-xs font-bold uppercase text-secondary font-mono">YOUR REAL-TIME GPS POSITION</span>
                    <h4 className="font-bold text-sm text-white mt-1">Latitude: {position.latitude.toFixed(5)}</h4>
                    <h4 className="font-bold text-sm text-white">Longitude: {position.longitude.toFixed(5)}</h4>
                    <div className="mt-2 text-xs text-gray-300 space-y-0.5 border-t border-white/10 pt-2 font-mono">
                      <p>Accuracy: ±{position.accuracy} meters</p>
                      <p>Speed: {position.speedKmH} km/h</p>
                      <p>Heading: {position.heading ? `${Math.round(position.heading)}°` : 'N/A'}</p>
                    </div>
                  </div>
                </Popup>
              </Marker>

              <Circle
                center={[position.latitude, position.longitude]}
                radius={position.accuracy}
                pathOptions={{
                  color: '#2563eb',
                  fillColor: '#03b5d3',
                  fillOpacity: 0.15,
                  weight: 1
                }}
              />
            </>
          )}

          {/* Live Polyline Travel Path */}
          {pathHistory.length > 1 && (
            <Polyline
              positions={pathHistory}
              pathOptions={{ color: '#03b5d3', weight: 4, opacity: 0.7, dashArray: '8, 8' }}
            />
          )}

          {/* City Infrastructure Markers */}
          {filteredMarkers.map((marker) => (
            <Marker
              key={marker.id}
              position={[marker.latitude, marker.longitude]}
              icon={createCustomIcon(marker.type)}
            >
              <Popup>
                <div className="p-1 min-w-[180px]">
                  <span className="text-[10px] font-bold uppercase text-secondary">{marker.type}</span>
                  <h4 className="font-semibold text-sm text-white">{marker.title}</h4>
                  <p className="text-xs text-gray-300 mt-1">{marker.description}</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Developer Debug Panel */}
      {showDebug && position && (
        <GlassCard className="p-3 text-[11px] font-mono grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 bg-surface-lowest/80 border border-white/10">
          <div>
            <span className="text-gray-400">LATITUDE</span>
            <p className="font-bold text-white">{position.latitude.toFixed(6)}</p>
          </div>
          <div>
            <span className="text-gray-400">LONGITUDE</span>
            <p className="font-bold text-white">{position.longitude.toFixed(6)}</p>
          </div>
          <div>
            <span className="text-gray-400">ACCURACY</span>
            <p className="font-bold text-emerald-400">±{position.accuracy}m</p>
          </div>
          <div>
            <span className="text-gray-400">SPEED</span>
            <p className="font-bold text-cyan-400">{position.speedKmH} km/h</p>
          </div>
          <div>
            <span className="text-gray-400">HEADING</span>
            <p className="font-bold text-amber-400">{position.heading ? `${Math.round(position.heading)}°` : 'N/A'}</p>
          </div>
          <div>
            <span className="text-gray-400">TIMESTAMP</span>
            <p className="font-bold text-gray-300">{new Date(position.timestamp).toLocaleTimeString()}</p>
          </div>
        </GlassCard>
      )}
    </div>
  );
};
