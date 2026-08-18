import React from 'react';
import {
  Sparkles,
  Search,
  PlusCircle,
  Network,
  Briefcase,
  TrendingUp,
  Building2,
  Cpu,
  Share2,
  Award,
  Flame,
  CheckCircle2,
  User,
} from 'lucide-react';
import { StudentProfile } from '../types/innovation';

export type ActiveTab =
  | 'ecosystem'
  | 'passport'
  | 'publish'
  | 'discovery'
  | 'investors'
  | 'colleges'
  | 'matcher'
  | 'graph'
  | 'challenges'
  | 'feed';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  passport: StudentProfile;
  onOpenPassport: () => void;
  onOpenPublish: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  passport,
  onOpenPassport,
  onOpenPublish,
}) => {
  const tabs = [
    { id: 'ecosystem', label: 'Ecosystem', icon: Network },
    { id: 'passport', label: 'Passport', icon: Award },
    { id: 'publish', label: 'Publish', icon: PlusCircle },
    { id: 'discovery', label: 'Companies', icon: Briefcase },
    { id: 'investors', label: 'Investors', icon: TrendingUp },
    { id: 'colleges', label: 'Colleges', icon: Building2 },
    { id: 'matcher', label: 'AI Matcher', icon: Cpu },
    { id: 'graph', label: 'Knowledge Graph', icon: Share2 },
    { id: 'challenges', label: 'Challenges', icon: Flame },
    { id: 'feed', label: 'Live Feed', icon: Sparkles },
  ] as const;

  return (
    <header className="sticky top-0 z-50 bg-[#07090e]/90 backdrop-blur-md border-b border-slate-800/80 shadow-2xl">
      {/* Top Utility Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div
          onClick={() => setActiveTab('ecosystem')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 p-[2px] shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300">
            <div className="w-full h-full bg-[#07090e] rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse-glow" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 tracking-tight">
                INNOVATION EXCHANGE
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                PRO
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
              National Innovation Infrastructure
            </p>
          </div>
        </div>

        {/* Global Natural Language Search Bar */}
        <div className="flex-1 max-w-xl relative hidden md:block">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search innovations, e.g. 'computer vision for agriculture'..."
            className="w-full bg-[#0f1420] border border-slate-700/60 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/40 transition-all"
          />
        </div>

        {/* Actions & Student Profile Badge */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenPublish}
            className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-semibold px-3.5 py-2 rounded-xl shadow-lg shadow-cyan-500/25 transition-all duration-200 active:scale-95"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Publish Innovation</span>
          </button>

          {/* Student Passport Trigger Avatar */}
          <div
            onClick={onOpenPassport}
            className="flex items-center gap-2.5 bg-[#0f1420] hover:bg-[#182032] border border-slate-700/60 rounded-xl px-2.5 py-1.5 cursor-pointer transition-all group"
          >
            <div className="relative">
              <img
                src={passport.avatar}
                alt={passport.name}
                className="w-7 h-7 rounded-lg object-cover ring-2 ring-cyan-500/40 group-hover:ring-cyan-400"
              />
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 bg-[#07090e] rounded-full absolute -bottom-1 -right-1" />
            </div>
            <div className="hidden lg:block text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-slate-200">{passport.name}</span>
                <span className="text-[10px] text-cyan-400 bg-cyan-500/10 px-1 py-0.2 rounded font-mono">
                  {passport.passportId}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 block">{passport.college}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tab Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto scrollbar-none border-t border-slate-800/60">
        <nav className="flex space-x-1 py-1.5 min-w-max">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as ActiveTab)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/40 shadow-inner'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#0f1420]/80'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400 animate-pulse' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.id === 'matcher' && (
                  <span className="ml-1 px-1.5 py-0.2 text-[9px] font-bold rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                    LIVE
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
