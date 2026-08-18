import React from 'react';
import {
  Sparkles,
  ArrowRight,
  GraduationCap,
  Building2,
  Briefcase,
  TrendingUp,
  Cpu,
  ShieldCheck,
  Award,
  Zap,
  CheckCircle,
} from 'lucide-react';
import { ActiveTab } from './Header';
import { mockInnovations } from '../services/innovationMockData';

interface EcosystemViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenPublish: () => void;
}

export const EcosystemView: React.FC<EcosystemViewProps> = ({ setActiveTab, onOpenPublish }) => {
  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden glass-panel-glow p-8 sm:p-12 border border-slate-700/60 bg-gradient-to-br from-[#0f1420] via-[#07090e] to-[#182032]">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>National Innovation Infrastructure Platform</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Students build. Companies discover.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
              Investors fund. Colleges collaborate.
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Transitioning academic projects into a verified national innovation marketplace powered by AI evaluation, multi-dimensional knowledge graphs, and real-time enterprise matching.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={onOpenPublish}
              className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Publish Innovation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab('graph')}
              className="flex items-center gap-2 bg-[#0f1420] hover:bg-[#182032] border border-slate-700 text-slate-200 font-semibold px-6 py-3 rounded-xl transition-all"
            >
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>Explore Innovation Graph</span>
            </button>
          </div>
        </div>

        {/* Live Ecosystem Metrics Bar */}
        <div className="mt-10 pt-8 border-t border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#07090e]/60 rounded-xl p-4 border border-slate-800">
            <div className="text-2xl font-black text-cyan-400">1,420+</div>
            <div className="text-xs text-slate-400 font-medium">Published Innovations</div>
          </div>
          <div className="bg-[#07090e]/60 rounded-xl p-4 border border-slate-800">
            <div className="text-2xl font-black text-blue-400">380+</div>
            <div className="text-xs text-slate-400 font-medium">Verified College Labs</div>
          </div>
          <div className="bg-[#07090e]/60 rounded-xl p-4 border border-slate-800">
            <div className="text-2xl font-black text-purple-400">₹4.2 Cr</div>
            <div className="text-xs text-slate-400 font-medium">Grants & Funding Deployed</div>
          </div>
          <div className="bg-[#07090e]/60 rounded-xl p-4 border border-slate-800">
            <div className="text-2xl font-black text-emerald-400">190+</div>
            <div className="text-xs text-slate-400 font-medium">Active Enterprise Challenges</div>
          </div>
        </div>
      </div>

      {/* Interactive Core Ecosystem Flowchart Diagram */}
      <div className="bg-[#0f1420] rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white">Core Ecosystem Flow</h2>
          <p className="text-xs sm:text-sm text-slate-400">
            How Students, Colleges, Companies, and Investors interconnect through AI matching intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          {/* Column 1: Students */}
          <div
            onClick={() => setActiveTab('passport')}
            className="bg-[#07090e] p-5 rounded-2xl border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all hover:scale-[1.02] group"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-3 group-hover:bg-cyan-500/20">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white mb-2">STUDENTS</h3>
            <ul className="text-xs text-slate-400 space-y-1.5">
              <li className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 text-cyan-400" /> Publish Ideas & Code</li>
              <li className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 text-cyan-400" /> Innovation Passports</li>
              <li className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 text-cyan-400" /> Build Inter-Disciplinary Teams</li>
            </ul>
          </div>

          {/* Column 2: Colleges */}
          <div
            onClick={() => setActiveTab('colleges')}
            className="bg-[#07090e] p-5 rounded-2xl border border-slate-800 hover:border-blue-500/50 cursor-pointer transition-all hover:scale-[1.02] group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-3 group-hover:bg-blue-500/20">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white mb-2">COLLEGES</h3>
            <ul className="text-xs text-slate-400 space-y-1.5">
              <li className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 text-blue-400" /> Showcase Research Labs</li>
              <li className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 text-blue-400" /> Faculty Exchange</li>
              <li className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 text-blue-400" /> Joint Hackathons & Grants</li>
            </ul>
          </div>

          {/* Column 3: Companies */}
          <div
            onClick={() => setActiveTab('discovery')}
            className="bg-[#07090e] p-5 rounded-2xl border border-slate-800 hover:border-purple-500/50 cursor-pointer transition-all hover:scale-[1.02] group"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-3 group-hover:bg-purple-500/20">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white mb-2">COMPANIES</h3>
            <ul className="text-xs text-slate-400 space-y-1.5">
              <li className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 text-purple-400" /> Discover Top Builders</li>
              <li className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 text-purple-400" /> Sponsor Challenges</li>
              <li className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 text-purple-400" /> License & Acquire Tech</li>
            </ul>
          </div>

          {/* Column 4: Investors */}
          <div
            onClick={() => setActiveTab('investors')}
            className="bg-[#07090e] p-5 rounded-2xl border border-slate-800 hover:border-emerald-500/50 cursor-pointer transition-all hover:scale-[1.02] group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-3 group-hover:bg-emerald-500/20">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white mb-2">INVESTORS</h3>
            <ul className="text-xs text-slate-400 space-y-1.5">
              <li className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 text-emerald-400" /> Evaluate Verified Startups</li>
              <li className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 text-emerald-400" /> Direct Seed Investment</li>
              <li className="flex items-center gap-1.5"><CheckCircle className="w-3 h-3 text-emerald-400" /> Patent & IP Audits</li>
            </ul>
          </div>
        </div>

        {/* Central AI Matching Core Banner */}
        <div
          onClick={() => setActiveTab('matcher')}
          className="bg-gradient-to-r from-cyan-950/40 via-[#0f1420] to-purple-950/40 p-6 rounded-2xl border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 cursor-pointer hover:border-cyan-400 transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
              <Zap className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-base font-bold text-white flex items-center gap-2">
                <span>AI MATCHING ENGINE</span>
                <span className="px-2 py-0.5 text-[10px] rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                  REAL-TIME RAG
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Continuous compatibility evaluation across Talent, Funding, Corporate Challenges, and Shared Research Labs.
              </p>
            </div>
          </div>
          <button className="flex items-center gap-2 text-xs font-bold text-cyan-400 bg-cyan-500/10 px-4 py-2 rounded-xl border border-cyan-500/30 hover:bg-cyan-500/20 whitespace-nowrap">
            <span>Launch Matching Simulator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Featured Innovations Spotlight */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">Spotlight Innovations</h2>
            <p className="text-xs text-slate-400">High AI-score projects ready for industry pilot & investment</p>
          </div>
          <button
            onClick={() => setActiveTab('feed')}
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
          >
            <span>View All Innovations</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockInnovations.slice(0, 2).map((item) => (
            <div
              key={item.id}
              className="bg-[#0f1420] rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-semibold">
                      {item.category}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-mono font-bold">
                      {item.stage}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold">
                    <Award className="w-3.5 h-3.5 text-purple-400" />
                    <span>AI Score {item.aiScore.overall}/100</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white hover:text-cyan-400 cursor-pointer transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">{item.summary}</p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={item.author.avatar}
                    alt={item.author.name}
                    className="w-6 h-6 rounded-full object-cover ring-1 ring-cyan-500/40"
                  />
                  <span className="text-xs font-medium text-slate-300">{item.author.name}</span>
                  <span className="text-[10px] text-slate-500">• {item.author.college}</span>
                </div>
                <button
                  onClick={() => setActiveTab('feed')}
                  className="text-xs font-semibold text-cyan-400 hover:underline"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
