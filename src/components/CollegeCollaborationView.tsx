import React, { useState } from 'react';
import {
  Building2,
  Users,
  Search,
  Cpu,
  Share2,
  CheckCircle2,
  MapPin,
  FlaskConical,
  Award,
  BookOpen,
} from 'lucide-react';
import { innovationEngine } from '../services/innovationEngine';

export const CollegeCollaborationView: React.FC = () => {
  const [query, setQuery] = useState('rural AI');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const labs = innovationEngine.getLabs().filter((lab) => {
    const q = query.toLowerCase();
    const matchName = lab.collegeName.toLowerCase().includes(q);
    const matchLab = lab.labName.toLowerCase().includes(q);
    const matchFocus = lab.researchFocus.some((f) => f.toLowerCase().includes(q));
    return !query.trim() || matchName || matchLab || matchFocus;
  });

  const handleAction = (type: string, labName: string) => {
    setToastMsg(`Action dispatched: "${type}" to ${labName}. Faculty lead notified!`);
    setTimeout(() => setToastMsg(null), 4000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="bg-[#0f1420] rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold">
          <Building2 className="w-3.5 h-3.5" />
          <span>Inter-University Research & Lab Network</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">College Collaboration Hub</h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Discover which universities are working on rural AI, share high-end laboratory equipment, and initiate joint research projects.
        </p>

        {/* Natural Language Query Search */}
        <div className="pt-2 relative">
          <Search className="w-4 h-4 text-blue-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try searching: 'Which universities are researching rural AI?'..."
            className="w-full bg-[#07090e] border border-blue-500/40 rounded-2xl pl-11 pr-4 py-3 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          />
        </div>
      </div>

      {/* Toast Feedback */}
      {toastMsg && (
        <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-blue-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* College Labs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {labs.map((lab) => (
          <div
            key={lab.id}
            className="bg-[#0f1420] rounded-2xl p-6 border border-slate-800 hover:border-blue-500/40 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded bg-blue-500/10 text-blue-400 text-xs font-bold border border-blue-500/20">
                  {lab.department}
                </span>
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-400" />
                  {lab.location}
                </span>
              </div>

              <h3 className="text-base font-bold text-white">{lab.labName}</h3>
              <p className="text-xs font-semibold text-slate-300">{lab.collegeName}</p>

              {/* Research Focus Tags */}
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Research Focus:</span>
                <div className="flex flex-wrap gap-1">
                  {lab.researchFocus.map((rf, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">
                      {rf}
                    </span>
                  ))}
                </div>
              </div>

              {/* Shared Equipment */}
              <div className="bg-[#07090e] p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-cyan-400 font-bold uppercase block flex items-center gap-1">
                  <FlaskConical className="w-3.5 h-3.5" /> Shared Equipment:
                </span>
                <p className="text-xs text-slate-300 leading-snug">{lab.sharedEquipment.join(' • ')}</p>
              </div>

              <div className="text-xs text-slate-400">
                <p><strong>Faculty Lead:</strong> {lab.facultyLead}</p>
                <p><strong>Open Collaborations:</strong> {lab.openCollaborationsCount} Active Projects</p>
              </div>
            </div>

            {/* Collaboration Action Triggers */}
            <div className="pt-3 border-t border-slate-800 grid grid-cols-2 gap-2 text-[11px]">
              <button
                onClick={() => handleAction('Request Lab Access', lab.labName)}
                className="px-3 py-2 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 border border-blue-500/30 font-semibold"
              >
                Lab Access
              </button>
              <button
                onClick={() => handleAction('Joint Hackathon', lab.labName)}
                className="px-3 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold"
              >
                Joint Hackathon
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
