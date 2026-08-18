import React, { useState } from 'react';
import {
  Briefcase,
  Search,
  Award,
  Users,
  Building,
  CheckCircle,
  ExternalLink,
  Github,
  Sparkles,
  UserPlus,
  HeartHandshake,
  Database,
  GraduationCap,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { InnovationProject, InnovationStage } from '../types/innovation';
import { innovationEngine } from '../services/innovationEngine';

export const CompanyDiscoveryView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('computer vision for agriculture');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStage, setSelectedStage] = useState<string>('All');
  const [actionSuccessMessage, setActionSuccessMessage] = useState<string | null>(null);

  const projects = innovationEngine.searchProjectsByQuery(searchQuery).filter((p) => {
    const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
    const stageMatch = selectedStage === 'All' || p.stage === selectedStage;
    return catMatch && stageMatch;
  });

  const handleAction = (actionName: string, projectTitle: string) => {
    setActionSuccessMessage(`Successfully dispatched request: "${actionName}" for project "${projectTitle}". Team notified!`);
    setTimeout(() => setActionSuccessMessage(null), 4000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="bg-[#0f1420] rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Enterprise Talent & Technology Discovery</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Companies Discover Innovations</h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Discover verified student builders, sponsor domain challenges, offer pilot access, or acquire cutting-edge IP.
        </p>

        {/* Natural Language Prompt Input */}
        <div className="pt-3 relative">
          <Search className="w-4 h-4 text-cyan-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Try searching: 'Find students working on computer vision for agriculture'..."
            className="w-full bg-[#07090e] border border-cyan-500/40 rounded-2xl pl-11 pr-4 py-3 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 shadow-inner"
          />
        </div>
      </div>

      {/* Toast Feedback */}
      {actionSuccessMessage && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{actionSuccessMessage}</span>
        </div>
      )}

      {/* Filter Matrix */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#0f1420] p-4 rounded-2xl border border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Domain Sector:</span>
          {['All', 'Agritech', 'Healthcare', 'Climate', 'EdTech', 'Cybersecurity', 'Robotics'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-purple-500 text-white font-bold'
                  : 'bg-[#07090e] text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Stage:</span>
          {['All', 'IDEA', 'PROTOTYPE', 'MVP', 'PILOT', 'DEPLOYED'].map((stg) => (
            <button
              key={stg}
              onClick={() => setSelectedStage(stg)}
              className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-medium transition-all ${
                selectedStage === stg
                  ? 'bg-cyan-500 text-[#07090e] font-bold'
                  : 'bg-[#07090e] text-slate-400 hover:text-slate-200'
              }`}
            >
              {stg}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.length === 0 ? (
          <div className="col-span-2 text-center py-12 text-slate-400 text-xs">
            No projects matched query "{searchQuery}". Try searching "agriculture" or "health".
          </div>
        ) : (
          projects.map((proj) => (
            <div
              key={proj.id}
              className="bg-[#0f1420] rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-purple-500/10 text-purple-400 text-xs font-bold border border-purple-500/20">
                      {proj.category}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-[10px] font-bold">
                      {proj.stage}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-purple-400 text-xs font-bold">
                    <Award className="w-3.5 h-3.5" />
                    <span>AI Score {proj.aiScore.overall}/100</span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-white">{proj.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">{proj.summary}</p>

                {/* Team & College Info */}
                <div className="flex items-center justify-between text-xs bg-[#07090e] p-3 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-2">
                    <img
                      src={proj.author.avatar}
                      alt={proj.author.name}
                      className="w-6 h-6 rounded-full object-cover ring-1 ring-cyan-500"
                    />
                    <div>
                      <span className="text-slate-200 font-semibold block">{proj.author.name}</span>
                      <span className="text-[10px] text-slate-400">{proj.author.college}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block">Team Size</span>
                    <span className="text-xs font-bold text-slate-200">{proj.teamSize} Members</span>
                  </div>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.technology.map((t, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Company Action Triggers */}
              <div className="pt-4 border-t border-slate-800 space-y-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                  Company Actions:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
                  <button
                    onClick={() => handleAction('Recruit / Hire Builder', proj.title)}
                    className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-all"
                  >
                    <UserPlus className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Hire Builder</span>
                  </button>

                  <button
                    onClick={() => handleAction('Sponsor Pilot', proj.title)}
                    className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 transition-all"
                  >
                    <HeartHandshake className="w-3.5 h-3.5 text-purple-400" />
                    <span>Sponsor Pilot</span>
                  </button>

                  <button
                    onClick={() => handleAction('Provide Dataset / API', proj.title)}
                    className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 border border-blue-500/30 transition-all"
                  >
                    <Database className="w-3.5 h-3.5 text-blue-400" />
                    <span>Share Dataset</span>
                  </button>

                  <button
                    onClick={() => handleAction('Offer Internship', proj.title)}
                    className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 transition-all"
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Internship</span>
                  </button>

                  <button
                    onClick={() => handleAction('Acquire / License Technology', proj.title)}
                    aria-label={`Acquire or License Technology for ${proj.title}`}
                    className="col-span-2 sm:col-span-2 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition-all font-semibold"
                  >
                    <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                    <span>Acquire / License IP</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
