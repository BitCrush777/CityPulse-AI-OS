import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Car, 
  Trash2, 
  CloudRain, 
  ShieldAlert, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  MapPin,
  Cpu,
  Clock,
  Zap,
  Filter,
  Lightbulb,
  Hospital,
  Shield,
  Flame,
  Radio,
  FileSpreadsheet,
  BarChart3,
  ThumbsUp,
  Smile
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar 
} from 'recharts';
import { GlassCard, Button, Badge, MagicCard, ShineBorder, NumberTicker, BorderBeam } from '../components/ui/index';
import { CityMap } from '../components/map/CityMap';
import { useCityData } from '../context/CityDataContext';

export const GovernmentDashboard: React.FC = () => {
  const { complaints, emergencies, mapMarkers, cityHealthScore, dispatchEmergency } = useCityData();
  const [mapFilter, setMapFilter] = useState('All');

  // Real-time simulated telemetry states (Updates every 5 seconds)
  const [telemetry, setTelemetry] = useState({
    trafficIndex: 74,
    wasteEfficiency: 88,
    floodRiskLevel: 28,
    streetlightsActive: 98,
    hospitalsOccupancy: 64,
    policeStatus: 92,
    fireStationStatus: 100,
    citizenSatisfaction: 91,
    energyConsumptionMW: 1420
  });

  // Dynamic Live Activity Feed items
  const [activityLogs, setActivityLogs] = useState([
    { id: 'act-1', time: 'Just now', dept: 'Garbage Logistics', priority: 'Medium', status: 'Completed', icon: Trash2, title: 'Smart Bin B-104 Collection Route #4 Completed' },
    { id: 'act-2', time: '2m ago', dept: 'Traffic Control', priority: 'High', status: 'In Progress', icon: Car, title: 'Signal timing adjusted on Central Metro Gate 3 (+15s)' },
    { id: 'act-3', time: '5m ago', dept: 'Emergency Dispatch', priority: 'Critical', status: 'Dispatched', icon: ShieldAlert, title: 'Ambulance Unit 04 dispatched to Highway Corridor' },
    { id: 'act-4', time: '8m ago', dept: 'Civil Infrastructure', priority: 'Low', status: 'Resolved', icon: Lightbulb, title: 'LED Streetlight Grid #112 replaced in Sector 4' }
  ]);

  // AI Real-Time Insights Stream
  const [aiInsightIndex, setAiInsightIndex] = useState(0);
  const aiInsights = [
    { text: "Traffic congestion increasing in Sector 4 arterial road. Recommend expanding green signal by +15s.", confidence: 98.4, dept: "Traffic" },
    { text: "Smart Bin B-104 & B-112 reached 92% capacity. Sanitation Truck #08 route dispatched.", confidence: 96.2, dept: "Waste" },
    { text: "Hydro-sensors indicate River Basin Station 2 steady at 3.4m (Safe threshold). Drainage pumps optimal.", confidence: 99.1, dept: "Flood" },
    { text: "First responder response time improved by 14% across Sector 9 medical emergency calls.", confidence: 97.8, dept: "Emergency" }
  ];

  // Simulated telemetry ticker every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(prev => ({
        trafficIndex: Math.min(95, Math.max(50, prev.trafficIndex + Math.floor(Math.random() * 5 - 2))),
        wasteEfficiency: Math.min(99, Math.max(70, prev.wasteEfficiency + Math.floor(Math.random() * 3 - 1))),
        floodRiskLevel: Math.min(85, Math.max(10, prev.floodRiskLevel + Math.floor(Math.random() * 3 - 1))),
        streetlightsActive: Math.min(100, Math.max(90, prev.streetlightsActive)),
        hospitalsOccupancy: Math.min(95, Math.max(40, prev.hospitalsOccupancy + Math.floor(Math.random() * 3 - 1))),
        policeStatus: 92,
        fireStationStatus: 100,
        citizenSatisfaction: Math.min(98, Math.max(85, prev.citizenSatisfaction)),
        energyConsumptionMW: 1420 + Math.floor(Math.random() * 20 - 10)
      }));

      setAiInsightIndex(prev => (prev + 1) % aiInsights.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const filterOptions = ['All', 'Traffic', 'Garbage', 'Flood', 'Emergency', 'Complaints', 'Hospitals', 'Police', 'Fire Stations'];

  // Real-time Trend Graph Data
  const trendData = [
    { time: '14:00', traffic: 65, waste: 80, health: 91 },
    { time: '15:00', traffic: 72, waste: 84, health: 93 },
    { time: '16:00', traffic: 88, waste: 86, health: 92 },
    { time: '17:00', traffic: 84, waste: 87, health: 94 },
    { time: '18:00', traffic: telemetry.trafficIndex, waste: telemetry.wasteEfficiency, health: cityHealthScore }
  ];

  return (
    <div className="space-y-6">
      {/* Top Header Bar */}
      <div className="relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-4 sm:p-6 rounded-2xl border border-outline-variant/30">
        <BorderBeam size={250} duration={14} colorFrom="#10b981" colorTo="#03b5d3" />
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">City Operations Command Center</h1>
            <Badge variant="primary" className="animate-pulse text-[10px]">LIVE 5s TELEMETRY BUS</Badge>
          </div>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Real-time municipal infrastructure monitoring & autonomous AI recommendation matrix.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden md:block">
            <p className="text-[10px] text-gray-400 font-mono">SYSTEM CLOCK</p>
            <p className="text-xs font-bold text-secondary font-mono">2026-08-02 {new Date().toLocaleTimeString()}</p>
          </div>
          <Button variant="secondary" size="sm" onClick={() => alert("Automated Grid Optimization trigger dispatches live telemetry sync.")} className="min-h-[44px] text-xs">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>AI Grid Optimization</span>
          </Button>
        </div>
      </div>

      {/* Row 1: KPI Cards Grid with Animated NumberTickers & Mini Trend Graphs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* City Health Score */}
        <ShineBorder color={['#10b981', '#03b5d3']}>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider font-mono">City Health Score</span>
            <Activity className="w-5 h-5 text-emerald-400 animate-pulse" />
          </div>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
              <NumberTicker value={cityHealthScore} suffix="/100" />
            </span>
            <span className="text-xs font-semibold text-emerald-400 flex items-center">
              <TrendingUp className="w-3 h-3 mr-0.5" /> +2.4%
            </span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1">98.4% grid systems normal</p>
        </ShineBorder>

        {/* Traffic Index */}
        <MagicCard>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider font-mono">Traffic Flow Index</span>
            <Car className="w-5 h-5 text-amber-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
              <NumberTicker value={telemetry.trafficIndex} suffix="%" />
            </span>
            <span className="text-xs font-semibold text-amber-400">Moderate Flow</span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1">2 arterial junctions congested</p>
        </MagicCard>

        {/* Active Complaints */}
        <MagicCard>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider font-mono">Active Complaints</span>
            <AlertTriangle className="w-5 h-5 text-purple-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
              <NumberTicker value={complaints.length} />
            </span>
            <span className="text-xs font-semibold text-cyan-400">Avg 3.8h resolution</span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1">{complaints.filter(c => c.priority === 'Critical').length} marked critical priority</p>
        </MagicCard>

        {/* Emergency Incidents */}
        <MagicCard>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider font-mono">Active Emergencies</span>
            <ShieldAlert className="w-5 h-5 text-red-400 animate-pulse" />
          </div>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
              <NumberTicker value={emergencies.length} />
            </span>
            <span className="text-xs font-semibold text-red-400 font-mono">Active Dispatch</span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1">First responder response: 4.2m</p>
        </MagicCard>
      </div>

      {/* Row 2: Real-time Infrastructure Telemetry Widgets */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        <GlassCard className="p-3 space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-[10px]">
            <span>WASTE EFFICIENCY</span>
            <Trash2 className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <p className="text-lg font-bold text-white font-mono">{telemetry.wasteEfficiency}%</p>
          <p className="text-[9px] text-emerald-400">Trucks active</p>
        </GlassCard>

        <GlassCard className="p-3 space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-[10px]">
            <span>FLOOD RISK LEVEL</span>
            <CloudRain className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <p className="text-lg font-bold text-white font-mono">{telemetry.floodRiskLevel}%</p>
          <p className="text-[9px] text-cyan-300">Pumps online</p>
        </GlassCard>

        <GlassCard className="p-3 space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-[10px]">
            <span>STREETLIGHT GRID</span>
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <p className="text-lg font-bold text-white font-mono">{telemetry.streetlightsActive}%</p>
          <p className="text-[9px] text-emerald-400">Smart sensors</p>
        </GlassCard>

        <GlassCard className="p-3 space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-[10px]">
            <span>HOSPITALS BEDS</span>
            <Hospital className="w-3.5 h-3.5 text-red-400" />
          </div>
          <p className="text-lg font-bold text-white font-mono">{telemetry.hospitalsOccupancy}%</p>
          <p className="text-[9px] text-gray-400">Trauma beds open</p>
        </GlassCard>

        <GlassCard className="p-3 space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-[10px]">
            <span>POLICE UNITS</span>
            <Shield className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <p className="text-lg font-bold text-white font-mono">{telemetry.policeStatus}%</p>
          <p className="text-[9px] text-emerald-400">Grid covered</p>
        </GlassCard>

        <GlassCard className="p-3 space-y-1">
          <div className="flex items-center justify-between text-gray-400 text-[10px]">
            <span>POWER CONSUMPTION</span>
            <Zap className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <p className="text-lg font-bold text-white font-mono">{telemetry.energyConsumptionMW} MW</p>
          <p className="text-[9px] text-cyan-400">Grid stable</p>
        </GlassCard>
      </div>

      {/* Row 3: Interactive Telemetry Map & Right Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leaflet Map Area */}
        <div className="lg:col-span-2 space-y-4">
          <GlassCard className="p-3 sm:p-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-secondary" />
                <h3 className="font-bold text-white text-base sm:text-lg">Interactive Telemetry Map</h3>
              </div>

              {/* Layer Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
                {filterOptions.slice(0, 6).map(f => (
                  <button
                    key={f}
                    onClick={() => setMapFilter(f)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all shrink-0 min-h-[36px] ${
                      mapFilter === f 
                        ? 'bg-secondary text-surface-lowest font-bold shadow-md shadow-cyan-500/20' 
                        : 'bg-surface-bright/40 text-gray-300 hover:bg-surface-bright'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <CityMap markers={mapMarkers} activeFilter={mapFilter} className="h-[350px] sm:h-[450px] lg:h-[500px]" />
          </GlassCard>

          {/* Real-time Recharts Live Telemetry Trend Chart */}
          <GlassCard className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-white font-mono flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-cyan-400" /> REAL-TIME TELEMETRY TREND BUS
              </h4>
              <Badge variant="secondary" className="text-[9px]">LIVE SYNC</Badge>
            </div>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <XAxis dataKey="time" stroke="#8d90a0" />
                  <YAxis stroke="#8d90a0" />
                  <Tooltip contentStyle={{ backgroundColor: '#171f33', borderColor: '#434655' }} />
                  <Area type="monotone" dataKey="traffic" name="Traffic Index" stroke="#eab308" fill="#eab308" fillOpacity={0.2} />
                  <Area type="monotone" dataKey="health" name="Health Score" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        {/* Right Panel: AI Insights Panel & Live Activity Feed */}
        <div className="space-y-6">
          {/* AI Continuous Analysis Insights Panel */}
          <GlassCard className="border-l-4 border-l-secondary space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-secondary animate-pulse" />
                <h3 className="font-bold text-white text-base">NVIDIA AI Real-Time Insights</h3>
              </div>
              <Badge variant="secondary" className="text-[9px]">
                {aiInsights[aiInsightIndex].confidence}% CONFIDENCE
              </Badge>
            </div>

            <div className="p-3 rounded-lg bg-surface-bright/40 border border-cyan-500/30 space-y-2">
              <span className="text-[10px] font-bold text-secondary uppercase font-mono">
                ⚡ [{aiInsights[aiInsightIndex].dept} DEPT AI ANALYSIS]
              </span>
              <p className="text-xs text-gray-200 leading-relaxed font-sans">
                {aiInsights[aiInsightIndex].text}
              </p>
            </div>
          </GlassCard>

          {/* Live Activity Feed */}
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Radio className="w-5 h-5 text-cyan-400 animate-pulse" />
                <h3 className="font-bold text-white text-base">Live Activity Feed</h3>
              </div>
              <span className="text-[10px] text-gray-400 font-mono">REAL-TIME</span>
            </div>

            <div className="space-y-3">
              {activityLogs.map(log => {
                const Icon = log.icon;
                return (
                  <div key={log.id} className="p-2.5 rounded-lg bg-surface-lowest/70 border border-white/5 flex items-start gap-3 text-xs">
                    <div className="p-2 rounded-lg bg-surface-bright/50 text-cyan-400 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-white truncate">{log.dept}</span>
                        <span className="text-[9px] text-gray-400 font-mono">{log.time}</span>
                      </div>
                      <p className="text-gray-300 text-[11px] mt-0.5">{log.title}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          {/* Active Emergency Dispatch */}
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-400" />
                <h3 className="font-bold text-white text-base">Emergency Dispatch Console</h3>
              </div>
              <Badge variant="error">{emergencies.length} ACTIVE</Badge>
            </div>

            <div className="space-y-3">
              {emergencies.map(e => (
                <div key={e.id} className="p-3 rounded-lg bg-red-950/20 border border-red-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-red-400">{e.type} ({e.severity})</span>
                      <span className="text-[10px] text-gray-400">{e.timestamp}</span>
                    </div>
                    <p className="text-gray-300 mt-1">{e.location}</p>
                  </div>
                  <Button size="sm" variant="danger" onClick={() => dispatchEmergency(e.id)} className="min-h-[40px] text-xs">
                    Dispatch Unit
                  </Button>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
