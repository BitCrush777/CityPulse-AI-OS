import React, { useState } from 'react';
import { 
  FileText, 
  Plus, 
  MapPin, 
  Upload, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Filter,
  Search
} from 'lucide-react';
import { GlassCard, Button, Badge } from '../components/ui';
import { useCityData } from '../context/CityDataContext';
import type { Complaint } from '../types';

export const ComplaintPortalPage: React.FC = () => {
  const { complaints, addComplaint, updateComplaintStatus } = useCityData();
  const [showModal, setShowModal] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('All');

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Complaint['category']>('Infrastructure');
  const [location, setLocation] = useState('');
  const [latitude, setLatitude] = useState(12.9716);
  const [longitude, setLongitude] = useState(77.5946);
  const [priority, setPriority] = useState<Complaint['priority']>('Medium');
  const [submitting, setSubmitting] = useState(false);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    await addComplaint({
      title,
      description,
      category,
      location: location || 'Central District Sector 4',
      latitude: Number(latitude),
      longitude: Number(longitude),
      priority,
      photoUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=500',
    });

    setSubmitting(false);
    setShowModal(false);
    // Reset form
    setTitle('');
    setDescription('');
  };

  const filteredComplaints = filterCategory === 'All' 
    ? complaints 
    : complaints.filter(c => c.category === filterCategory);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-4 sm:p-6 rounded-2xl border border-outline-variant/30">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">Citizen Complaint Portal</h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Report municipal issues, track status, and view real-time civic resolution lifecycles.
          </p>
        </div>

        <Button variant="primary" onClick={() => setShowModal(true)} className="min-h-[44px]">
          <Plus className="w-4 h-4" />
          File New Complaint
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {['All', 'Infrastructure', 'Traffic', 'Garbage', 'Water/Flood', 'Emergency', 'Streetlight'].map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-2 rounded-full text-xs font-semibold transition-all shrink-0 min-h-[38px] ${
              filterCategory === cat
                ? 'bg-primary-container text-white shadow-lg shadow-blue-600/30'
                : 'glass-panel text-gray-300 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Responsive Complaints Grid (1 col Mobile -> 2 cols Tablet -> 3 cols Desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredComplaints.map(c => (
          <GlassCard key={c.id} hoverEffect className="flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Badge variant={c.priority === 'Critical' ? 'error' : c.priority === 'High' ? 'secondary' : 'primary'}>
                  {c.priority} Priority
                </Badge>
                <span className="text-[11px] font-mono text-gray-400">{c.createdAt}</span>
              </div>

              <h3 className="font-bold text-white text-base leading-snug">{c.title}</h3>
              <p className="text-xs text-gray-300 line-clamp-2">{c.description}</p>

              <div className="flex items-center gap-1.5 text-xs text-secondary font-mono">
                <MapPin className="w-3.5 h-3.5" />
                <span className="truncate">{c.location}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-gray-400">Status: <strong className="text-white">{c.status}</strong></span>

              {/* Status Action */}
              <div className="flex items-center gap-1">
                {c.status !== 'Resolved' && (
                  <button
                    onClick={() => updateComplaintStatus(c.id, 'Resolved')}
                    className="px-3 py-1.5 bg-emerald-500/20 text-emerald-400 rounded-lg text-[11px] font-bold border border-emerald-500/30 hover:bg-emerald-500/30 min-h-[36px]"
                  >
                    Mark Resolved
                  </button>
                )}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Submit Complaint Responsive Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="glass-panel w-full max-w-lg rounded-2xl p-4 sm:p-6 border border-white/10 space-y-5 my-auto max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-lg sm:text-xl font-bold text-white">File Civic Complaint</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white p-1">✕</button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Complaint Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Severe Road Pothole near School Gate"
                  className="w-full glass-input p-3 rounded-lg text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e: any) => setCategory(e.target.value)}
                    className="w-full glass-input p-3 rounded-lg text-white bg-surface-container"
                  >
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Traffic">Traffic</option>
                    <option value="Garbage">Garbage</option>
                    <option value="Water/Flood">Water/Flood</option>
                    <option value="Emergency">Emergency</option>
                    <option value="Streetlight">Streetlight</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Priority</label>
                  <select
                    value={priority}
                    onChange={(e: any) => setPriority(e.target.value)}
                    className="w-full glass-input p-3 rounded-lg text-white bg-surface-container"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Location Details</label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Street name, landmark..."
                  className="w-full glass-input p-3 rounded-lg text-white"
                />
              </div>

              <div>
                <label className="block text-gray-300 font-semibold mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue in detail..."
                  className="w-full glass-input p-3 rounded-lg text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <Button variant="ghost" onClick={() => setShowModal(false)} className="min-h-[44px]">Cancel</Button>
                <Button type="submit" variant="primary" disabled={submitting} className="min-h-[44px]">
                  {submitting ? 'Submitting...' : 'Submit Complaint'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
