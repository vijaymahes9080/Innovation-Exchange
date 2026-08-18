import React, { useState } from 'react';
import {
  Flame,
  Award,
  DollarSign,
  Calendar,
  CheckCircle2,
  Send,
  Building,
  Sparkles,
  Zap,
} from 'lucide-react';
import { CompanyChallenge } from '../types/innovation';
import { innovationEngine } from '../services/innovationEngine';

export const ChallengeMarketplaceView: React.FC = () => {
  const challenges = innovationEngine.getChallenges();
  const [selectedChallenge, setSelectedChallenge] = useState<CompanyChallenge | null>(null);
  const [solutionTitle, setSolutionTitle] = useState('');
  const [solutionDescription, setSolutionDescription] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  const handleSubmitSolution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedChallenge) return;
    setSubmittedMsg(`Solution "${solutionTitle}" submitted for ${selectedChallenge.title}! AI evaluation queued.`);
    setSelectedChallenge(null);
    setSolutionTitle('');
    setSolutionDescription('');
    setTimeout(() => setSubmittedMsg(null), 4000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="bg-[#0f1420] rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold">
          <Flame className="w-3.5 h-3.5" />
          <span>Industry Problem Marketplace</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Company Challenge Marketplace</h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Companies post real enterprise problems. Students build solutions to win cash rewards, pilot contracts, and startup incubation.
        </p>
      </div>

      {/* Toast Feedback */}
      {submittedMsg && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-amber-400" />
          <span>{submittedMsg}</span>
        </div>
      )}

      {/* Challenges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {challenges.map((item) => (
          <div
            key={item.id}
            className="bg-[#0f1420] rounded-2xl p-6 border border-slate-800 space-y-4 hover:border-amber-500/40 transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={item.companyLogo}
                    alt={item.companyName}
                    className="w-6 h-6 rounded-md object-cover"
                  />
                  <span className="text-xs font-semibold text-slate-300">{item.companyName}</span>
                </div>
                <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                  {item.category}
                </span>
              </div>

              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{item.problem}</p>

              {/* Reward & Pilot */}
              <div className="bg-[#07090e] p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Reward Pool</span>
                  <span className="text-sm font-extrabold text-amber-400">{item.reward}</span>
                </div>
                {item.pilotOpportunity && (
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/20">
                    Pilot Opportunity
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-1">
                {item.technology.map((t, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-slate-500" /> Deadline: {item.deadline}</span>
                <span>{item.submissionsCount} Submissions</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedChallenge(item)}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold py-2.5 rounded-xl shadow-lg shadow-amber-500/20 text-xs transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Submit Solution Entry</span>
            </button>
          </div>
        ))}
      </div>

      {/* Solution Submission Modal */}
      {selectedChallenge && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0f1420] border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Submit Solution: {selectedChallenge.title}</h2>
              <button
                onClick={() => setSelectedChallenge(null)}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                ✕ Close
              </button>
            </div>

            <form onSubmit={handleSubmitSolution} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Solution Title</label>
                <input
                  type="text"
                  required
                  value={solutionTitle}
                  onChange={(e) => setSolutionTitle(e.target.value)}
                  placeholder="e.g. Adaptive Micro-dosing System for Irrigation"
                  className="w-full bg-[#07090e] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Technical Approach & Demo Link</label>
                <textarea
                  rows={4}
                  required
                  value={solutionDescription}
                  onChange={(e) => setSolutionDescription(e.target.value)}
                  placeholder="Explain how your student team solves this corporate challenge..."
                  className="w-full bg-[#07090e] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold py-3 rounded-xl text-xs"
              >
                Submit Solution & Trigger AI Evaluation
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
