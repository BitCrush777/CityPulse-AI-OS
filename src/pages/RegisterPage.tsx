import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, User, Phone, ShieldCheck, ArrowRight, Cpu } from 'lucide-react';
import { GlassCard, Button } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../context/AuthContext';

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>('Citizen');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    if (!acceptTerms) {
      setErrorMsg('You must accept the terms of service.');
      return;
    }

    setLoading(true);
    await register(email, password, name, role, phoneNumber);
    setLoading(false);

    if (role === 'Citizen') {
      navigate('/dashboard/citizen');
    } else {
      navigate('/dashboard/government');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none" />

      <GlassCard className="w-full max-w-lg p-8 space-y-6 border border-outline-variant/40 shadow-2xl relative z-10">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-emerald-400 p-0.5 shadow-lg shadow-cyan-500/20 mx-auto">
            <div className="w-full h-full bg-surface-lowest rounded-[14px] flex items-center justify-center">
              <Cpu className="w-6 h-6 text-secondary animate-pulse" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white font-mono">Create CityPulse Account</h1>
          <p className="text-xs text-gray-400">Join the Smart City Operations Network</p>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-lg bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-semibold">
            ⚠️ {errorMsg}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4 text-xs">
          <div>
            <label className="block text-gray-300 font-semibold mb-1">Full Name</label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3 top-3 text-outline" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Commander Alex Vance"
                className="w-full glass-input pl-9 pr-3 py-2.5 rounded-lg text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-300 font-semibold mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-3 text-outline" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@citypulse.ai"
                  className="w-full glass-input pl-9 pr-3 py-2.5 rounded-lg text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 font-semibold mb-1">Phone Number (Optional)</label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3 top-3 text-outline" />
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+1 (555) 019-2834"
                  className="w-full glass-input pl-9 pr-3 py-2.5 rounded-lg text-white"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-gray-300 font-semibold mb-1">User Account Role Persona</label>
            <select
              value={role}
              onChange={(e: any) => setRole(e.target.value)}
              className="w-full glass-input p-2.5 rounded-lg text-white bg-surface-container font-semibold"
            >
              <option value="Citizen">👤 Citizen (Public Portal & Issues)</option>
              <option value="Government Officer">🛡️ Government Officer (Command Center & Dispatch)</option>
              <option value="City Admin">⚙️ City Admin (Full Infrastructure Controls)</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-300 font-semibold mb-1">Password</label>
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

            <div>
              <label className="block text-gray-300 font-semibold mb-1">Confirm Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3 top-3 text-outline" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full glass-input pl-9 pr-3 py-2.5 rounded-lg text-white"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="terms"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="rounded border-white/20 bg-surface-lowest text-primary"
            />
            <label htmlFor="terms" className="text-gray-300 text-[11px]">
              I accept the Municipal Data Governance & Privacy Terms
            </label>
          </div>

          <Button type="submit" disabled={loading} variant="primary" className="w-full py-3 shadow-lg shadow-blue-600/30">
            {loading ? 'Creating Account...' : 'Create Account'}
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </form>

        <div className="text-center text-xs text-gray-400 border-t border-white/10 pt-4">
          Already registered?{' '}
          <Link to="/login" className="text-secondary font-semibold hover:underline">
            Back to Sign In
          </Link>
        </div>
      </GlassCard>
    </div>
  );
};
