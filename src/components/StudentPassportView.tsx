import React from 'react';
import {
  Award,
  CheckCircle2,
  Code2,
  FileText,
  Github,
  Trophy,
  Users,
  Building,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Star,
  Eye,
  GitBranch,
} from 'lucide-react';
import { StudentProfile } from '../types/innovation';
import { mockInnovations } from '../services/innovationMockData';

interface StudentPassportViewProps {
  passport: StudentProfile;
  onOpenPublish: () => void;
}

export const StudentPassportView: React.FC<StudentPassportViewProps> = ({ passport, onOpenPublish }) => {
  const vijayProjects = mockInnovations.filter((p) => p.author.name === passport.name);

  return (
    <div className="space-y-8 pb-12">
      {/* Passport Header Card */}
      <div className="bg-[#0f1420] rounded-3xl p-6 sm:p-10 border border-slate-800 relative overflow-hidden glass-panel-glow">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative">
              <img
                src={passport.avatar}
                alt={passport.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover ring-4 ring-cyan-500/50 shadow-xl"
              />
              <div className="absolute -bottom-2 -right-2 bg-cyan-500 text-[#07090e] p-1.5 rounded-xl font-bold shadow-lg">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{passport.name}</h1>
                <span className="px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-400/40">
                  {passport.passportId}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-semibold border border-emerald-500/30 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Fully Verified</span>
                </span>
              </div>

              <p className="text-sm font-semibold text-cyan-400">{passport.tagline}</p>
              <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <Building className="w-3.5 h-3.5 text-slate-400" />
                  {passport.college} ({passport.department})
                </span>
                <span>Graduation: {passport.graduationYear}</span>
                <span>Industry Interest: <strong className="text-slate-200">{passport.industryInterest}</strong></span>
              </div>
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed pt-1">{passport.bio}</p>
            </div>
          </div>

          <button
            onClick={onOpenPublish}
            className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-lg shadow-cyan-500/25 transition-all whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4" />
            <span>Add New Innovation</span>
          </button>
        </div>

        {/* Passport Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mt-8 pt-8 border-t border-slate-800">
          <div className="bg-[#07090e] p-3.5 rounded-xl border border-slate-800 text-center">
            <div className="text-xl font-black text-cyan-400">{passport.projectsCount}</div>
            <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Projects</div>
          </div>
          <div className="bg-[#07090e] p-3.5 rounded-xl border border-slate-800 text-center">
            <div className="text-xl font-black text-blue-400">{passport.innovationsCount}</div>
            <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Innovations</div>
          </div>
          <div className="bg-[#07090e] p-3.5 rounded-xl border border-slate-800 text-center">
            <div className="text-xl font-black text-purple-400">{passport.researchPapersCount}</div>
            <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Papers</div>
          </div>
          <div className="bg-[#07090e] p-3.5 rounded-xl border border-slate-800 text-center">
            <div className="text-xl font-black text-pink-400">{passport.githubReposCount}</div>
            <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">GitHub Repos</div>
          </div>
          <div className="bg-[#07090e] p-3.5 rounded-xl border border-slate-800 text-center">
            <div className="text-xl font-black text-emerald-400">{passport.patentsCount}</div>
            <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Patents</div>
          </div>
          <div className="bg-[#07090e] p-3.5 rounded-xl border border-slate-800 text-center">
            <div className="text-xl font-black text-amber-400">{passport.hackathonsCount}</div>
            <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Hackathons</div>
          </div>
          <div className="bg-[#07090e] p-3.5 rounded-xl border border-slate-800 text-center">
            <div className="text-xl font-black text-cyan-300">{passport.skills.length}</div>
            <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Skills</div>
          </div>
          <div className="bg-[#07090e] p-3.5 rounded-xl border border-slate-800 text-center">
            <div className="text-xl font-black text-indigo-400">{passport.teamMembersCount}</div>
            <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Team Size</div>
          </div>
        </div>
      </div>

      {/* Grid Section: Verified Badges & Skills Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Verified Badges Matrix */}
        <div className="bg-[#0f1420] rounded-2xl p-6 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-bold text-white">Trust & Verification Matrix</h2>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#07090e] border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-200 font-medium">Student Verified</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#07090e] border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-200 font-medium">College Verified</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#07090e] border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-200 font-medium">Project Demo Verified</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#07090e] border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-200 font-medium">GitHub Verified</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#07090e] border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-200 font-medium">Faculty Verified</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#07090e] border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-200 font-medium">Patent Verified</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#07090e] border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-200 font-medium">Research Verified</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#07090e] border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-200 font-medium">Company Sponsored</span>
            </div>
          </div>
        </div>

        {/* Skills & Tech Stack */}
        <div className="bg-[#0f1420] rounded-2xl p-6 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-cyan-400" />
            <h2 className="text-base font-bold text-white">Technical Skills & Competencies</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {passport.skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/25 text-xs font-semibold"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-800/60 text-xs text-slate-400 space-y-1">
            <p><strong>Primary Focus:</strong> AI Vision Quantization, Autonomous Microcontrollers, RAG Architectures</p>
            <p><strong>Secondary Focus:</strong> Full-Stack React / Node, Distributed Sensors, Multi-Agent Systems</p>
          </div>
        </div>
      </div>

      {/* Built Innovations Showcase */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white">Innovations Built by {passport.name}</h2>

        <div className="grid grid-cols-1 gap-6">
          {vijayProjects.map((project) => (
            <div
              key={project.id}
              className="bg-[#0f1420] rounded-2xl p-6 border border-slate-800 space-y-4 hover:border-slate-700 transition-all"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 text-xs font-bold border border-cyan-500/20">
                      {project.category}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-xs font-mono font-bold">
                      {project.stage}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mt-1">{project.title}</h3>
                </div>

                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-bold">
                  <Award className="w-4 h-4 text-purple-400" />
                  <span>AI Score {project.aiScore.overall}/100</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{project.summary}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#07090e] p-4 rounded-xl border border-slate-800">
                <div>
                  <span className="text-slate-400 block font-medium">Problem:</span>
                  <span className="text-slate-200">{project.problem}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Solution:</span>
                  <span className="text-slate-200">{project.solution}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  {project.technology.map((tech, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[11px]">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-slate-400">
                  <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5 text-cyan-400" /> {project.viewsCount} views</span>
                  <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400" /> {project.starsCount} stars</span>
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-blue-400" /> {project.collaborationRequestsCount} collab</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
