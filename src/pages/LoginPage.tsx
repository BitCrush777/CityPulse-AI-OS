import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';
import { GlassCard, Button, Badge } from '../components/ui';
import { useAuth } from '../context/AuthContext';

export const LoginPage: React.FC = () => {
  const { login, resetPassword, toastMessage } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('officer.vance@citypulse.ai');
  const [password, setPassword] = useState('Password@123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      // Redirect role persona after successful Firebase auth
      if (email.includes('citizen')) {
        navigate('/dashboard/citizen');
      } else {
        navigate('/dashboard/government');
      }
    } catch (err) {
      // Error toast displayed by AuthContext
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail) return;
    await resetPassword(resetEmail);
    setShowResetModal(false);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none" />

      <GlassCard className="w-full max-w-md p-8 space-y-6 border border-outline-variant/40 shadow-2xl relative z-10">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-emerald-400 p-0.5 shadow-lg shadow-cyan-500/20 mx-auto">
            <div className="w-full h-full bg-surface-lowest rounded-[14px] flex items-center justify-center">
              <Cpu className="w-6 h-6 text-secondary animate-pulse" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white font-mono">Sign In to CityPulse</h1>
          <p className="text-xs text-gray-400">Access Smart City Telemetry & Command Center</p>
        </div>

        {/* Quick Persona Fill Buttons */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setEmail('officer.vance@citypulse.ai');
              setPassword('Password@123');
            }}
            className="flex-1 py-1.5 px-2 rounded-lg glass-panel hover:border-secondary text-[11px] text-gray-300 font-semibold truncate"
          >
            🛡️ Officer Demo
          </button>
          <button
            type="button"
            onClick={() => {
              setEmail('citizen.alex@citypulse.ai');
              setPassword('Password@123');
            }}
            className="flex-1 py-1.5 px-2 rounded-lg glass-panel hover:border-primary text-[11px] text-gray-300 font-semibold truncate"
          >
            👤 Citizen Demo
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          <div>
            <label className="block text-gray-300 font-semibold mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-3 text-outline" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="officer@citypulse.ai"
                className="w-full glass-input pl-9 pr-3 py-2.5 rounded-lg text-white"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label className="text-gray-300 font-semibold">Password</label>
              <button
                type="button"
                onClick={() => setShowResetModal(true)}
                className="text-secondary hover:underline text-[11px]"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-3 text-outline" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full glass-input pl-9 pr-10 py-2.5 rounded-lg text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer text-gray-300">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-white/20 bg-surface-lowest text-primary focus:ring-0"
              />
              <span>Remember me</span>
            </label>
          </div>

          <Button type="submit" disabled={loading} variant="primary" className="w-full py-3 shadow-lg shadow-blue-600/30">
            {loading ? 'Authenticating...' : 'Sign In to Command Center'}
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </form>

        <div className="text-center text-xs text-gray-400 border-t border-white/10 pt-4">
          Don't have an account?{' '}
          <Link to="/register" className="text-secondary font-semibold hover:underline">
            Create Account
          </Link>
        </div>
      </GlassCard>

      {/* Forgot Password Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <GlassCard className="w-full max-w-sm p-6 space-y-4 border border-white/10">
            <h3 className="text-lg font-bold text-white">Reset Password</h3>
            <p className="text-xs text-gray-300">Enter your email to receive a password reset instructions.</p>
            <form onSubmit={handleReset} className="space-y-4 text-xs">
              <input
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="your.email@citypulse.ai"
                className="w-full glass-input p-2.5 rounded-lg text-white"
              />
              <div className="flex justify-end gap-2">
                <Button variant="ghost" size="sm" onClick={() => setShowResetModal(false)}>Cancel</Button>
                <Button type="submit" variant="primary" size="sm">Send Reset Email</Button>
              </div>
            </form>
          </GlassCard>
        </div>
      )}
    </div>
  );
};
