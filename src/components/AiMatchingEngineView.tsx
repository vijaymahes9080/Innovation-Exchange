import React, { useState } from 'react';
import {
  Zap,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Building2,
  TrendingUp,
  FlaskConical,
  Award,
  Users,
} from 'lucide-react';
import { innovationEngine } from '../services/innovationEngine';

export const AiMatchingEngineView: React.FC = () => {
  const projects = innovationEngine.getProjects();
  const [selectedTitle, setSelectedTitle] = useState(projects[0]?.title || '');
  const [actionDone, setActionDone] = useState<string | null>(null);

  const matches = innovationEngine.getLiveMatches(selectedTitle);

  const handleAction = (label: string, target: string) => {
    setActionDone(`Dispatched: "${label}" to "${target}". Confirmation sent to inbox!`);
    setTimeout(() => setActionDone(null), 4000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="bg-[#0f1420] rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-semibold">
          <Zap className="w-3.5 h-3.5 animate-pulse" />
          <span>Real-Time RAG Matching Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">AI Innovation Matching Engine</h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Select any student project to dynamically simulate multi-dimensional compatibility across corporate challenges, VC funds, and university laboratories.
        </p>

        {/* Project Selector Dropdown */}
        <div className="pt-2">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
            Select Student Project to Match:
          </label>
          <select
            value={selectedTitle}
            onChange={(e) => setSelectedTitle(e.target.value)}
            className="w-full sm:w-1/2 bg-[#07090e] border border-cyan-500/40 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.title}>
                {p.title} (Category: {p.category})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Toast Feedback */}
      {actionDone && (
        <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
          <span>{actionDone}</span>
        </div>
      )}

      {/* Match Results Matrix */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Match Compatibility Results</h2>
          <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/30">
            {matches.length} Matches Found
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {matches.map((m) => (
            <div
              key={m.id}
              className="bg-[#0f1420] rounded-2xl p-6 border border-slate-800 hover:border-cyan-500/50 transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 text-xs font-bold border border-cyan-500/20">
                      {m.targetType}
                    </span>
                    <span className="text-xs text-slate-400">Match Target</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{m.targetEntity}</h3>
                </div>

                {/* Match Percentage Badge */}
                <div className="flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 px-4 py-2 rounded-2xl border border-cyan-500/40">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Compatibility</span>
                    <span className="text-xl font-black text-cyan-300">{m.compatibilityScore}%</span>
                  </div>
                </div>
              </div>

              {/* Match Reasons */}
              <div className="bg-[#07090e] p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
                <span className="text-slate-400 font-bold uppercase tracking-wider block text-[10px]">
                  AI Compatibility Reasons:
                </span>
                <ul className="space-y-1.5 text-slate-200">
                  {m.reasons.map((r, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => handleAction(m.actionLabel, m.targetEntity)}
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2"
                >
                  <span>{m.actionLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
