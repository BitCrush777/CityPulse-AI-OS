import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Activity, 
  Map, 
  Bot, 
  BarChart3, 
  User, 
  Settings, 
  ShieldAlert, 
  Trash2, 
  CloudRain, 
  Car, 
  Home, 
  Info, 
  Sparkles, 
  FileText,
  Users,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../ui';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, mobileOpen, setMobileOpen }) => {
  const location = useLocation();
  const { user } = useAuth();

  const isGov = user?.role === 'Government Officer' || user?.role === 'City Admin';

  const mainNavigation = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Features', path: '/features', icon: Sparkles },
  ];

  interface NavItem {
    name: string;
    path: string;
    icon: any;
    badge?: string;
    alert?: boolean;
  }

  const govDashboardItems: NavItem[] = [
    { name: 'Command Center', path: '/dashboard/government', icon: Activity, badge: 'LIVE' },
    { name: 'Complaint Portal', path: '/complaints', icon: FileText },
    { name: 'Traffic Telemetry', path: '/traffic', icon: Car },
    { name: 'Waste Logistics', path: '/waste', icon: Trash2 },
    { name: 'Flood Prediction', path: '/flood', icon: CloudRain },
    { name: 'Emergency Center', path: '/emergency', icon: ShieldAlert, alert: true },
    { name: 'AI Operations Agent', path: '/ai-assistant', icon: Bot },
    { name: 'City Analytics', path: '/analytics', icon: BarChart3 },
  ];

  const citizenDashboardItems: NavItem[] = [
    { name: 'Citizen Portal', path: '/dashboard/citizen', icon: Users },
    { name: 'Report Civic Issue', path: '/complaints', icon: FileText },
    { name: 'AI City Assistant', path: '/ai-assistant', icon: Bot },
    { name: 'Live City Map', path: '/analytics', icon: Map },
  ];

  const userItems: NavItem[] = [
    { name: 'User Profile', path: '/profile', icon: User },
    { name: 'System Settings', path: '/settings', icon: Settings },
  ];

  const currentNav: NavItem[] = isGov ? govDashboardItems : citizenDashboardItems;

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden transition-opacity"
        />
      )}

      {/* Sidebar Drawer */}
      <aside
        className={`fixed left-0 top-16 bottom-0 z-40 glass-panel border-r border-outline-variant/30 transition-all duration-300 flex flex-col ${
          // Desktop & Tablet behavior
          collapsed ? 'w-20 hidden md:flex' : 'w-64'
        } ${
          // Mobile Slide-in behavior
          mobileOpen ? 'translate-x-0 w-64 shadow-2xl flex' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Mobile Header Close */}
        <div className="flex items-center justify-between p-3 md:hidden border-b border-white/10">
          <span className="text-xs font-bold text-white font-mono">CITYPULSE OS MENU</span>
          <button onClick={() => setMobileOpen(false)} className="p-1 text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {/* Public Platform */}
          <div>
            {(!collapsed || mobileOpen) && (
              <h3 className="px-3 text-[11px] font-bold uppercase tracking-wider text-outline mb-2">
                Public Platform
              </h3>
            )}
            <nav className="space-y-1">
              {mainNavigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 min-h-[44px] ${
                      isActive
                        ? 'bg-primary-container/20 text-primary border border-primary-container/40'
                        : 'text-on-surfaceVariant hover:bg-surface-bright/30 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0 text-primary" />
                    {(!collapsed || mobileOpen) && <span>{item.name}</span>}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Operational Suite */}
          <div>
            {(!collapsed || mobileOpen) && (
              <div className="flex items-center justify-between px-3 mb-2">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-outline">
                  {isGov ? 'Government OS' : 'Citizen Suite'}
                </h3>
                <Badge variant={isGov ? 'secondary' : 'primary'} className="text-[10px] px-1.5 py-0">
                  {isGov ? 'Gov' : 'Citizen'}
                </Badge>
              </div>
            )}
            <nav className="space-y-1">
              {currentNav.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 min-h-[44px] ${
                      isActive
                        ? 'bg-primary-container text-white shadow-lg shadow-blue-600/30'
                        : 'text-on-surfaceVariant hover:bg-surface-bright/30 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon className={`w-5 h-5 shrink-0 ${item.alert ? 'text-red-400 animate-pulse' : ''}`} />
                      {(!collapsed || mobileOpen) && <span className="truncate">{item.name}</span>}
                    </div>
                    {(!collapsed || mobileOpen) && item.badge && (
                      <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/40 animate-pulse">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Account */}
          <div>
            {(!collapsed || mobileOpen) && (
              <h3 className="px-3 text-[11px] font-bold uppercase tracking-wider text-outline mb-2">
                Account
              </h3>
            )}
            <nav className="space-y-1">
              {userItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 min-h-[44px] ${
                      isActive
                        ? 'bg-primary-container/20 text-primary border border-primary-container/40'
                        : 'text-on-surfaceVariant hover:bg-surface-bright/30 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0 text-outline" />
                    {(!collapsed || mobileOpen) && <span>{item.name}</span>}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* System Footer Banner */}
        {(!collapsed || mobileOpen) && (
          <div className="p-3 m-3 rounded-xl bg-surface-lowest/60 border border-white/5">
            <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
              <span>NVIDIA AI Engine</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>
            <p className="text-[11px] text-secondary font-mono truncate">v3.8-Neural-Active</p>
          </div>
        )}
      </aside>
    </>
  );
};
