import React, { useState } from 'react';
import {
  TrendingUp,
  Filter,
  DollarSign,
  ShieldCheck,
  Award,
  Building,
  CheckCircle2,
  AlertTriangle,
  FileText,
  MapPin,
  Users,
  Sparkles,
} from 'lucide-react';
import { InvestorDeal } from '../types/innovation';
import { innovationEngine } from '../services/innovationEngine';

export const InvestorDiscoveryView: React.FC = () => {
  const [selectedSector, setSelectedSector] = useState<string>('All');
  const [selectedStage, setSelectedStage] = useState<string>('All');
  const [onlyPatented, setOnlyPatented] = useState<boolean>(false);
  const [appliedDealTitle, setAppliedDealTitle] = useState<string | null>(null);

  const deals = innovationEngine.filterInvestors(selectedSector, selectedStage).filter((d) => {
    if (onlyPatented) return d.verifiedPatent;
    return true;
  });

  const handleApplyFunding = (title: string) => {
    setAppliedDealTitle(title);
    setTimeout(() => setAppliedDealTitle(null), 4000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="bg-[#0f1420] rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Investor Discovery & Deal Room</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Investment Opportunities</h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Filter verified student startups by sector, funding requirements, patent status, and social impact score.
        </p>

        {/* Legal & Compliance Notice */}
        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>
            <strong>Compliance Note:</strong> Direct investment functionality includes appropriate grant, sponsorship, and preliminary funding application workflow controls for university incubators.
          </span>
        </div>
      </div>

      {/* Toast Feedback */}
      {appliedDealTitle && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Deal Room interest logged for "{appliedDealTitle}". Founder and college incubation center notified!</span>
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-[#0f1420] p-4 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Sector:</span>
            {['All', 'Agriculture AI', 'Healthcare IoT', 'Climate Tech', 'EdTech'].map((sec) => (
              <button
                key={sec}
                onClick={() => setSelectedSector(sec)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                  selectedSector === sec
                    ? 'bg-emerald-500 text-[#07090e] font-bold'
                    : 'bg-[#07090e] text-slate-400 hover:text-slate-200'
                }`}
              >
                {sec}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Stage:</span>
            {['All', 'PROTOTYPE', 'MVP', 'PILOT'].map((stg) => (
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

        {/* Checkbox for Verified Patent */}
        <label className="flex items-center gap-2 text-slate-300 font-medium cursor-pointer">
          <input
            type="checkbox"
            checked={onlyPatented}
            onChange={(e) => setOnlyPatented(e.target.checked)}
            className="rounded bg-[#07090e] border-slate-700 text-emerald-500 focus:ring-emerald-500"
          />
          <span>Verified Patent / IP Only</span>
        </label>
      </div>

      {/* Investment Deals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {deals.map((deal) => (
          <div
            key={deal.id}
            className="bg-[#0f1420] rounded-2xl p-6 border border-slate-800 space-y-4 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                  {deal.category}
                </span>
                <span className="text-lg font-black text-emerald-400 flex items-center gap-0.5">
                  <DollarSign className="w-4 h-4 text-emerald-500" />
                  <span>{deal.fundingRequested}</span>
                </span>
              </div>

              <h3 className="text-lg font-bold text-white">{deal.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{deal.summary}</p>

              {/* Verified Patent Badge */}
              <div className="flex items-center justify-between text-xs bg-[#07090e] p-3 rounded-xl border border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 block">IP / Patent Status</span>
                  <span className="font-semibold text-slate-200 flex items-center gap-1 mt-0.5">
                    {deal.verifiedPatent && <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />}
                    {deal.ipStatus}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block">Social Impact</span>
                  <span className="font-extrabold text-purple-400">{deal.socialImpactScore} / 100</span>
                </div>
              </div>

              {/* Traction & Team */}
              <div className="space-y-1 text-xs text-slate-400">
                <p><strong>Traction:</strong> {deal.traction}</p>
                <p><strong>Lead Student:</strong> {deal.leadStudent} ({deal.college})</p>
              </div>
            </div>

            <button
              onClick={() => handleApplyFunding(deal.title)}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-2.5 rounded-xl shadow-lg shadow-emerald-500/20 text-xs transition-all flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>Connect & Request Deal Room Memo</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
