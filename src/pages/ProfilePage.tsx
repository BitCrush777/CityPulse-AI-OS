import React, { useState } from 'react';
import { User, ShieldCheck, Mail, Calendar, Phone, Edit3, Camera, Save, Key } from 'lucide-react';
import { GlassCard, Button, Badge } from '../components/ui';
import { useAuth } from '../context/AuthContext';

export const ProfilePage: React.FC = () => {
  const { user, updateUserProfile } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await updateUserProfile({ displayName, phoneNumber });
    setSaving(false);
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto py-4">
      <GlassCard className="p-8 space-y-6 border border-outline-variant/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 via-cyan-400 to-emerald-400 p-0.5 shadow-xl shadow-cyan-500/20 flex items-center justify-center text-white text-3xl font-extrabold font-mono">
                {user?.displayName.charAt(0) || 'U'}
              </div>
              <button className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-primary-container text-white border border-white/20 hover:scale-110 transition-transform">
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-white">{user?.displayName}</h1>
                <Badge variant={user?.role === 'Citizen' ? 'primary' : 'secondary'}>
                  {user?.role}
                </Badge>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">{user?.email}</p>
              <p className="text-[11px] text-secondary font-mono mt-1">ID: {user?.uid}</p>
            </div>
          </div>

          <Button variant={isEditing ? 'ghost' : 'primary'} size="sm" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? 'Cancel Editing' : 'Edit Profile'}
          </Button>
        </div>

        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-4 text-xs">
            <div>
              <label className="block text-gray-300 font-semibold mb-1">Display Name</label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full glass-input p-3 rounded-lg text-white"
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 font-semibold mb-1">Phone Number</label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+1 (555) 019-2834"
                className="w-full glass-input p-3 rounded-lg text-white"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button type="submit" disabled={saving} variant="primary">
                <Save className="w-4 h-4" /> Save Profile Changes
              </Button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-surface-lowest/60 border border-white/5 space-y-1">
              <span className="text-[10px] text-gray-400 uppercase font-mono">DEPARTMENT / ACCESS</span>
              <p className="font-bold text-white">{user?.department || 'Public Municipal Portal'}</p>
            </div>

            <div className="p-4 rounded-xl bg-surface-lowest/60 border border-white/5 space-y-1">
              <span className="text-[10px] text-gray-400 uppercase font-mono">PHONE CONTACT</span>
              <p className="font-bold text-white">{user?.phoneNumber || 'Not configured'}</p>
            </div>

            <div className="p-4 rounded-xl bg-surface-lowest/60 border border-white/5 space-y-1">
              <span className="text-[10px] text-gray-400 uppercase font-mono">MEMBER SINCE</span>
              <p className="font-bold text-cyan-400 font-mono">{user?.joinedDate || '2026-01-15'}</p>
            </div>

            <div className="p-4 rounded-xl bg-surface-lowest/60 border border-white/5 space-y-1">
              <span className="text-[10px] text-gray-400 uppercase font-mono">ACCOUNT STATUS</span>
              <p className="font-bold text-emerald-400 font-mono">Active (Verified)</p>
            </div>
          </div>
        )}
      </GlassCard>
    </div>
  );
};
