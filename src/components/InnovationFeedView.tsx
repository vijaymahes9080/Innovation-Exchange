import React, { useState } from 'react';
import {
  Sparkles,
  Flame,
  Star,
  Eye,
  Users,
  Building,
  ShieldCheck,
  Award,
  CheckCircle2,
  Share2,
} from 'lucide-react';
import { innovationEngine } from '../services/innovationEngine';

export const InnovationFeedView: React.FC = () => {
  const projects = innovationEngine.getProjects();
  const [starredIds, setStarredIds] = useState<Record<string, boolean>>({});
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const toggleStar = (id: string, title: string) => {
    setStarredIds((prev) => {
      const next = !prev[id];
      if (next) {
        setToastMsg(`Starred innovation "${title}". Saved to your passport!`);
        setTimeout(() => setToastMsg(null), 3000);
      }
      return { ...prev, [id]: next };
    });
  };

  const handleRequestCollab = (title: string) => {
    setToastMsg(`Collaboration request sent for "${title}". Student team notified!`);
    setTimeout(() => setToastMsg(null), 3000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="bg-[#0f1420] rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Professional Builder Network</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">🔥 Trending Innovations Feed</h1>
        <p className="text-xs sm:text-sm text-slate-400">
          No generic social media noise. The primary unit is the innovation.
        </p>
      </div>

      {/* Toast Feedback */}
      {toastMsg && (
        <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Innovations Feed Grid */}
      <div className="space-y-6">
        {projects.map((proj) => {
          const isStarred = Boolean(starredIds[proj.id]);
          return (
            <div
              key={proj.id}
              className="bg-[#0f1420] rounded-2xl p-6 border border-slate-800 space-y-4 hover:border-slate-700 transition-all"
            >
              {/* Top Meta */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <img
                    src={proj.author.avatar}
                    alt={proj.author.name}
                    className="w-10 h-10 rounded-xl object-cover ring-2 ring-cyan-500/40"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{proj.author.name}</span>
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    </div>
                    <span className="text-xs text-slate-400">
                      {proj.author.role} • {proj.author.college}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 text-xs font-bold border border-cyan-500/20">
                    {proj.category}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 font-mono text-xs font-bold border border-purple-500/20">
                    {proj.stage}
                  </span>
                </div>
              </div>

              {/* Title & Summary */}
              <div>
                <h2 className="text-lg font-bold text-white hover:text-cyan-400 cursor-pointer transition-colors">
                  {proj.title}
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed mt-1">{proj.summary}</p>
              </div>

              {/* Verified Badges */}
              <div className="flex flex-wrap gap-2 text-[10px]">
                <span className="px-2 py-0.5 rounded bg-[#07090e] border border-slate-800 text-emerald-400 font-medium">
                  ✓ Student Verified
                </span>
                <span className="px-2 py-0.5 rounded bg-[#07090e] border border-slate-800 text-emerald-400 font-medium">
                  ✓ College Verified
                </span>
                {proj.badges.demoVerified && (
                  <span className="px-2 py-0.5 rounded bg-[#07090e] border border-slate-800 text-emerald-400 font-medium">
                    ✓ Project Demo Verified
                  </span>
                )}
                {proj.badges.githubVerified && (
                  <span className="px-2 py-0.5 rounded bg-[#07090e] border border-slate-800 text-emerald-400 font-medium">
                    ✓ GitHub Verified
                  </span>
                )}
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#07090e] p-3 rounded-xl border border-slate-800 text-xs text-slate-300">
                <div className="flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-cyan-400" />
                  <span>⭐ <strong>{proj.viewsCount}</strong> views</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span>🤝 <strong>{proj.collaborationRequestsCount}</strong> collab requests</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Building className="w-4 h-4 text-purple-400" />
                  <span>🏢 <strong>{proj.companyInterestCount}</strong> companies interested</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-emerald-400" />
                  <span>AI Score: <strong>{proj.aiScore.overall}/100</strong></span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleStar(proj.id, proj.title)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                      isStarred
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : 'bg-[#07090e] text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <Star className={`w-3.5 h-3.5 ${isStarred ? 'fill-amber-400 text-amber-400' : 'text-slate-400'}`} />
                    <span>{isStarred ? 'Starred' : 'Star Project'}</span>
                  </button>

                  <button
                    onClick={() => handleRequestCollab(proj.title)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold transition-all"
                  >
                    <Users className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Request Collaboration</span>
                  </button>
                </div>

                <span className="text-[10px] text-slate-500 font-mono">Published {proj.createdAt}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
