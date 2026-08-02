import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import { BarChart3, TrendingUp, Cpu, Activity } from 'lucide-react';
import { GlassCard, Badge } from '../components/ui';

const responseTimeData = [
  { time: '00:00', traffic: 12, complaints: 4, flood: 2 },
  { time: '04:00', traffic: 8, complaints: 2, flood: 1 },
  { time: '08:00', traffic: 45, complaints: 14, flood: 5 },
  { time: '12:00', traffic: 52, complaints: 22, flood: 8 },
  { time: '16:00', traffic: 68, complaints: 18, flood: 6 },
  { time: '20:00', traffic: 34, complaints: 11, flood: 3 },
];

const categoryDistribution = [
  { name: 'Infrastructure', value: 35, color: '#2563eb' },
  { name: 'Traffic', value: 25, color: '#03b5d3' },
  { name: 'Garbage', value: 20, color: '#4ae176' },
  { name: 'Water/Flood', value: 12, color: '#eab308' },
  { name: 'Emergency', value: 8, color: '#ef4444' },
];

export const AnalyticsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-2xl border border-outline-variant/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white">City Analytics Hub</h1>
          <p className="text-sm text-gray-400 mt-1">
            Recharts powered analytical metrics across municipal sectors.
          </p>
        </div>
        <Badge variant="secondary">NVIDIA TELEMETRY ENGINE</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Area Response Times */}
        <GlassCard className="space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Activity className="w-5 h-5 text-secondary" /> Incident Response Volume (24h)
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3449" />
                <XAxis dataKey="time" stroke="#8d90a0" />
                <YAxis stroke="#8d90a0" />
                <Tooltip contentStyle={{ backgroundColor: '#171f33', borderColor: '#434655' }} />
                <Area type="monotone" dataKey="traffic" stackId="1" stroke="#4cd7f6" fill="#03b5d3" fillOpacity={0.4} />
                <Area type="monotone" dataKey="complaints" stackId="1" stroke="#b4c5ff" fill="#2563eb" fillOpacity={0.4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Chart 2: Category Pie Distribution */}
        <GlassCard className="space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-tertiary" /> Complaint Category Distribution
          </h3>
          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label>
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#171f33', borderColor: '#434655' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
