import React, { useState } from 'react';
import {
  Sparkles,
  Award,
  CheckCircle,
  AlertCircle,
  Layers,
  Code2,
  Globe,
  Github,
  DollarSign,
  TrendingUp,
  FileText,
  Info,
} from 'lucide-react';
import { InnovationStage, InnovationProject } from '../types/innovation';
import { innovationEngine } from '../services/innovationEngine';

interface PublishInnovationViewProps {
  onSuccess: (newProject: InnovationProject) => void;
}

export const PublishInnovationView: React.FC<PublishInnovationViewProps> = ({ onSuccess }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Agritech' | 'Healthcare' | 'Climate' | 'EdTech' | 'Cybersecurity' | 'Robotics'>('Agritech');
  const [problem, setProblem] = useState('');
  const [solution, setSolution] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [technologyInput, setTechnologyInput] = useState('YOLOv8, Python, IoT, PyTorch');
  const [stage, setStage] = useState<InnovationStage>('PROTOTYPE');
  const [estimatedMarket, setEstimatedMarket] = useState('₹2,500 Cr Addressable Market');
  const [fundingRequired, setFundingRequired] = useState('₹15,00,000');
  const [researchPaper, setResearchPaper] = useState('');
  const [prototypeDetails, setPrototypeDetails] = useState('');
  const [teamSize, setTeamSize] = useState(4);

  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [calculatedScore, setCalculatedScore] = useState<ReturnType<typeof innovationEngine.calculateAiScore> | null>(null);

  const stages: InnovationStage[] = ['IDEA', 'PROTOTYPE', 'MVP', 'PILOT', 'DEPLOYED', 'STARTUP'];

  const handleRunAiAnalysis = () => {
    setAiAnalyzing(true);
    setTimeout(() => {
      const techArray = technologyInput.split(',').map((t) => t.trim()).filter(Boolean);
      const tempProject: Partial<InnovationProject> = {
        title,
        category,
        problem,
        solution,
        demoUrl,
        repoUrl,
        technology: techArray,
        stage,
        estimatedMarket,
        fundingRequired,
        researchPaper,
        prototypeDetails,
        teamSize,
      };
      const result = innovationEngine.calculateAiScore(tempProject);
      setCalculatedScore(result);
      setAiAnalyzing(false);
    }, 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const techArray = technologyInput.split(',').map((t) => t.trim()).filter(Boolean);

    const newProj = innovationEngine.addProject({
      title: title || 'Autonomous Edge Vision System',
      summary: solution || 'Edge AI vision processing for low-cost hardware.',
      category,
      problem: problem || 'Lack of automated early pathogen detection.',
      solution: solution || 'Lightweight YOLOv8 model running on Jetson Nano.',
      demoUrl,
      repoUrl,
      technology: techArray.length ? techArray : ['YOLOv8', 'Python', 'IoT'],
      stage,
      estimatedMarket,
      fundingRequired,
      researchPaper,
      prototypeDetails: prototypeDetails || 'Lab tested prototype.',
      teamSize,
      author: {
        name: 'Vijay Mahes',
        role: 'Lead AI Engineer',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        college: 'National Institute of Technology',
      },
      badges: {
        studentVerified: true,
        collegeVerified: true,
        demoVerified: Boolean(demoUrl),
        githubVerified: Boolean(repoUrl),
        facultyVerified: true,
      },
    });

    onSuccess(newProj);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="bg-[#0f1420] rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Innovation Lifecycle Submission</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Publish an Innovation</h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Submit your project to trigger automatic AI evaluation, score generation, and enterprise matching.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Innovation Stage Selector */}
        <div className="bg-[#0f1420] rounded-2xl p-6 border border-slate-800 space-y-4">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
            1. Select Innovation Stage
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
            {stages.map((stg) => (
              <button
                type="button"
                key={stg}
                onClick={() => setStage(stg)}
                className={`py-2 px-3 rounded-xl text-xs font-bold font-mono transition-all border ${
                  stage === stg
                    ? 'bg-cyan-500 text-[#07090e] border-cyan-400 shadow-lg shadow-cyan-500/30'
                    : 'bg-[#07090e] text-slate-400 border-slate-800 hover:border-slate-700'
                }`}
              >
                {stg}
              </button>
            ))}
          </div>
        </div>

        {/* Project Core Details */}
        <div className="bg-[#0f1420] rounded-2xl p-6 border border-slate-800 space-y-4">
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
            2. Project Specifications
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs text-slate-400 mb-1">Innovation Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. AI Crop Disease Detection & Autonomous Spraying"
                className="w-full bg-[#07090e] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Domain Sector</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-[#07090e] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
              >
                <option value="Agritech">Agritech</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Climate">Climate Tech</option>
                <option value="EdTech">EdTech</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="Robotics">Robotics</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Problem Statement</label>
              <textarea
                rows={3}
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="Describe the exact real-world pain point being solved..."
                className="w-full bg-[#07090e] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Proposed Solution</label>
              <textarea
                rows={3}
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
                placeholder="Describe your technical innovation and approach..."
                className="w-full bg-[#07090e] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Live Demo URL (Optional)</label>
              <input
                type="url"
                value={demoUrl}
                onChange={(e) => setDemoUrl(e.target.value)}
                placeholder="https://demo.innovationexchange.org/my-project"
                className="w-full bg-[#07090e] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">GitHub Repository (Optional)</label>
              <input
                type="url"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/username/repository"
                className="w-full bg-[#07090e] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Technologies (Comma separated)</label>
              <input
                type="text"
                value={technologyInput}
                onChange={(e) => setTechnologyInput(e.target.value)}
                className="w-full bg-[#07090e] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Funding Required</label>
              <input
                type="text"
                value={fundingRequired}
                onChange={(e) => setFundingRequired(e.target.value)}
                className="w-full bg-[#07090e] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Team Size</label>
              <input
                type="number"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full bg-[#07090e] border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* AI Innovation Analysis Section */}
        <div className="bg-[#0f1420] rounded-2xl p-6 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>3. AI Innovation Analysis & Score Generator</span>
              </h2>
              <p className="text-xs text-slate-400">
                AI computes scores across 6 vectors and provides transparent explanations.
              </p>
            </div>
            <button
              type="button"
              onClick={handleRunAiAnalysis}
              disabled={aiAnalyzing}
              className="bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-bold px-4 py-2 rounded-xl border border-cyan-500/40 transition-all flex items-center gap-1.5"
            >
              <Sparkles className={`w-3.5 h-3.5 ${aiAnalyzing ? 'animate-spin' : ''}`} />
              <span>{aiAnalyzing ? 'Analyzing...' : 'Run AI Analysis'}</span>
            </button>
          </div>

          {calculatedScore && (
            <div className="space-y-6 pt-4 border-t border-slate-800">
              {/* Overall Score Badge */}
              <div className="flex items-center justify-between p-4 rounded-xl bg-purple-500/10 border border-purple-500/30">
                <div className="flex items-center gap-3">
                  <Award className="w-8 h-8 text-purple-400" />
                  <div>
                    <span className="text-xs text-purple-300 block font-bold uppercase tracking-wider">Overall AI Innovation Score</span>
                    <span className="text-2xl font-black text-white">{calculatedScore.overall} / 100</span>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold border border-purple-400/40">
                  Verified Breakdown
                </span>
              </div>

              {/* 6 Scores Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-[#07090e] p-3 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400">Technical Innovation</div>
                  <div className="text-lg font-bold text-cyan-400">{calculatedScore.technicalInnovation}/100</div>
                </div>
                <div className="bg-[#07090e] p-3 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400">Market Potential</div>
                  <div className="text-lg font-bold text-blue-400">{calculatedScore.marketPotential}/100</div>
                </div>
                <div className="bg-[#07090e] p-3 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400">Social Impact</div>
                  <div className="text-lg font-bold text-purple-400">{calculatedScore.socialImpact}/100</div>
                </div>
                <div className="bg-[#07090e] p-3 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400">Scalability</div>
                  <div className="text-lg font-bold text-emerald-400">{calculatedScore.scalability}/100</div>
                </div>
                <div className="bg-[#07090e] p-3 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400">Implementation</div>
                  <div className="text-lg font-bold text-amber-400">{calculatedScore.implementation}/100</div>
                </div>
                <div className="bg-[#07090e] p-3 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400">Research Strength</div>
                  <div className="text-lg font-bold text-pink-400">{calculatedScore.researchStrength}/100</div>
                </div>
              </div>

              {/* Explainability Section */}
              <div className="bg-[#07090e] p-4 rounded-xl border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
                  <Info className="w-4 h-4" />
                  <span>Transparent Score Explanations (Why scores were given)</span>
                </div>
                <div className="text-xs space-y-2 text-slate-300">
                  <p>• <strong>Technical Innovation ({calculatedScore.technicalInnovation}):</strong> {calculatedScore.explanations.technicalInnovation}</p>
                  <p>• <strong>Market Potential ({calculatedScore.marketPotential}):</strong> {calculatedScore.explanations.marketPotential}</p>
                  <p>• <strong>Social Impact ({calculatedScore.socialImpact}):</strong> {calculatedScore.explanations.socialImpact}</p>
                  <p>• <strong>Scalability ({calculatedScore.scalability}):</strong> {calculatedScore.explanations.scalability}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Submit CTA */}
        <div className="flex justify-end gap-4">
          <button
            type="submit"
            className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-cyan-500/25 transition-all text-sm"
          >
            Publish to National Innovation Exchange
          </button>
        </div>
      </form>
    </div>
  );
};
