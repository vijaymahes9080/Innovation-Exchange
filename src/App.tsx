import React, { useState } from 'react';
import { Header, ActiveTab } from './components/Header';
import { EcosystemView } from './components/EcosystemView';
import { StudentPassportView } from './components/StudentPassportView';
import { PublishInnovationView } from './components/PublishInnovationView';
import { CompanyDiscoveryView } from './components/CompanyDiscoveryView';
import { InvestorDiscoveryView } from './components/InvestorDiscoveryView';
import { CollegeCollaborationView } from './components/CollegeCollaborationView';
import { AiMatchingEngineView } from './components/AiMatchingEngineView';
import { InnovationGraphView } from './components/InnovationGraphView';
import { ChallengeMarketplaceView } from './components/ChallengeMarketplaceView';
import { InnovationFeedView } from './components/InnovationFeedView';
import { mockStudentPassport } from './services/innovationMockData';
import { InnovationProject } from './types/innovation';
import { Sparkles, Network, Heart } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('ecosystem');
  const [searchQuery, setSearchQuery] = useState('');
  const [passport, setPassport] = useState(mockStudentPassport);
  const [publishedToast, setPublishedToast] = useState<string | null>(null);

  const handlePublishSuccess = (newProject: InnovationProject) => {
    setPassport((prev) => ({
      ...prev,
      projectsCount: prev.projectsCount + 1,
      innovationsCount: prev.innovationsCount + 1,
    }));
    setPublishedToast(`Successfully published "${newProject.title}" to Innovation Exchange!`);
    setActiveTab('feed');
    setTimeout(() => setPublishedToast(null), 5000);
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans selection:bg-cyan-500 selection:text-black">
      {/* Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        passport={passport}
        onOpenPassport={() => setActiveTab('passport')}
        onOpenPublish={() => setActiveTab('publish')}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {publishedToast && (
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/40 text-cyan-200 text-xs font-semibold flex items-center justify-between shadow-xl">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>{publishedToast}</span>
            </div>
            <button onClick={() => setPublishedToast(null)} className="text-slate-400 hover:text-white">
              ✕
            </button>
          </div>
        )}

        {activeTab === 'ecosystem' && (
          <EcosystemView
            setActiveTab={setActiveTab}
            onOpenPublish={() => setActiveTab('publish')}
          />
        )}
        {activeTab === 'passport' && (
          <StudentPassportView
            passport={passport}
            onOpenPublish={() => setActiveTab('publish')}
          />
        )}
        {activeTab === 'publish' && (
          <PublishInnovationView onSuccess={handlePublishSuccess} />
        )}
        {activeTab === 'discovery' && <CompanyDiscoveryView />}
        {activeTab === 'investors' && <InvestorDiscoveryView />}
        {activeTab === 'colleges' && <CollegeCollaborationView />}
        {activeTab === 'matcher' && <AiMatchingEngineView />}
        {activeTab === 'graph' && <InnovationGraphView />}
        {activeTab === 'challenges' && <ChallengeMarketplaceView />}
        {activeTab === 'feed' && <InnovationFeedView />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#07090e] py-8 mt-12 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Network className="w-4 h-4 text-cyan-400" />
            <span className="font-bold text-slate-300">INNOVATION EXCHANGE</span>
            <span>— National Innovation Infrastructure Platform</span>
          </div>

          <p className="flex items-center gap-1">
            Built for Students, Colleges, Companies, Mentors & Investors
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
