import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Activity, 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  Menu, 
  ShieldCheck, 
  UserCheck, 
  LogOut,
  Cpu
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Button, Badge } from '../ui';

interface NavbarProps {
  toggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ toggleSidebar }) => {
  const { user, logout, toggleRole } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 left-0 right-0 h-16 z-50 glass-panel border-b border-outline-variant/30 px-4 flex items-center justify-between">
      {/* Left side: Brand logo & Sidebar collapse toggle */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg text-on-surfaceVariant hover:bg-surface-bright/40 transition-colors"
          aria-label="Toggle navigation drawer"
        >
          <Menu className="w-5 h-5 text-white" />
        </button>

        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-emerald-400 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-surface-lowest rounded-[10px] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-secondary animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg tracking-tight text-white font-mono">
                CityPulse <span className="text-secondary">AI</span>
              </span>
              <Badge variant="primary" className="text-[9px] py-0 px-1">
                OS v3.8
              </Badge>
            </div>
            <p className="text-[10px] text-gray-400 -mt-1 hidden sm:block">
              Smart City Command & Telemetry Platform
            </p>
          </div>
        </Link>
      </div>

      {/* Center: Quick Command Search */}
      <div className="hidden md:flex items-center relative max-w-md w-full mx-4">
        <Search className="w-4 h-4 absolute left-3 text-outline" />
        <input
          type="text"
          placeholder="Search city sectors, incidents, complaints, or AI commands..."
          className="w-full glass-input text-xs rounded-full pl-9 pr-12 py-2 transition-all focus:ring-2 focus:ring-primary-container"
        />
        <kbd className="absolute right-3 text-[10px] bg-surface-bright/50 border border-white/10 px-1.5 py-0.5 rounded text-gray-400">
          ⌘K
        </kbd>
      </div>

      {/* Right side: Quick actions, Theme toggle, User Role & Profile */}
      <div className="flex items-center gap-3">
        {/* Role Toggle Switcher */}
        {user && (
          <button
            onClick={toggleRole}
            className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-high/60 border border-white/10 hover:border-secondary/50 text-xs font-medium text-on-surface transition-all"
            title="Switch User Role Persona"
          >
            {user.role === 'Government Officer' ? (
              <>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Gov Admin Mode</span>
              </>
            ) : (
              <>
                <UserCheck className="w-4 h-4 text-cyan-400" />
                <span>Citizen View Mode</span>
              </>
            )}
          </button>
        )}

        {/* Notifications Button */}
        <button
          className="relative p-2 rounded-lg text-on-surfaceVariant hover:bg-surface-bright/40 transition-colors"
          aria-label="View system alerts"
        >
          <Bell className="w-5 h-5 text-gray-300" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error border border-surface-lowest"></span>
        </button>

        {/* Light/Dark Theme Switcher */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-on-surfaceVariant hover:bg-surface-bright/40 transition-colors"
          aria-label="Toggle theme mode"
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5 text-amber-400" />
          ) : (
            <Moon className="w-5 h-5 text-indigo-600" />
          )}
        </button>

        {/* User Account / Auth Actions */}
        {user ? (
          <div className="flex items-center gap-2 pl-2 border-l border-white/10">
            <Link to="/profile" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold ring-2 ring-blue-400/30">
                {user.displayName.charAt(0)}
              </div>
              <div className="hidden xl:block text-left">
                <p className="text-xs font-semibold text-white group-hover:text-secondary transition-colors">
                  {user.displayName}
                </p>
                <p className="text-[10px] text-gray-400">{user.role}</p>
              </div>
            </Link>

            <button
              onClick={logout}
              className="p-1.5 rounded-lg text-gray-400 hover:text-error hover:bg-error-container/20 transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button size="sm" variant="ghost">
                Sign In
              </Button>
            </Link>
            <Link to="/register">
              <Button size="sm" variant="primary">
                Register
              </Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};
