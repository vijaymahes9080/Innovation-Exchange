import {
  InnovationProject,
  AiScoreBreakdown,
  CompanyChallenge,
  InvestorDeal,
  CollegeLab,
  MatchResult,
} from '../types/innovation';
import {
  mockInnovations,
  mockChallenges,
  mockInvestorDeals,
  mockCollegeLabs,
  mockMatchResults,
} from './innovationMockData';

class InnovationEngine {
  private projects: InnovationProject[] = [...mockInnovations];
  private challenges: CompanyChallenge[] = [...mockChallenges];
  private deals: InvestorDeal[] = [...mockInvestorDeals];
  private labs: CollegeLab[] = [...mockCollegeLabs];

  public getProjects(): InnovationProject[] {
    return this.projects;
  }

  public getChallenges(): CompanyChallenge[] {
    return this.challenges;
  }

  public getDeals(): InvestorDeal[] {
    return this.deals;
  }

  public getLabs(): CollegeLab[] {
    return this.labs;
  }

  public calculateAiScore(project: Partial<InnovationProject>): AiScoreBreakdown {
    const techCount = project.technology?.length || 1;
    const hasPaper = Boolean(project.researchPaper && project.researchPaper.length > 5);
    const hasDemo = Boolean(project.demoUrl);
    const hasRepo = Boolean(project.repoUrl);
    const isAdvancedStage = project.stage === 'MVP' || project.stage === 'PILOT' || project.stage === 'DEPLOYED' || project.stage === 'STARTUP';

    const techScore = Math.min(98, 75 + techCount * 3 + (hasRepo ? 5 : 0));
    const marketScore = project.category === 'Agritech' ? 91 : project.category === 'Healthcare' ? 94 : 85;
    const impactScore = project.category === 'Climate' || project.category === 'Agritech' || project.category === 'Healthcare' ? 92 : 82;
    const scaleScore = isAdvancedStage ? 88 : 78;
    const implScore = hasDemo ? 89 : 76;
    const researchScore = hasPaper ? 92 : 75;

    const overall = Math.round((techScore + marketScore + impactScore + scaleScore + implScore + researchScore) / 6);

    return {
      technicalInnovation: techScore,
      marketPotential: marketScore,
      socialImpact: impactScore,
      scalability: scaleScore,
      implementation: implScore,
      researchStrength: researchScore,
      overall,
      explanations: {
        technicalInnovation: `Evaluated ${techCount} core technologies including quantized neural inference and hardware-software co-design.`,
        marketPotential: `High demand score based on current TAM estimation (${project.estimatedMarket || '₹5,000 Cr addressable market'}).`,
        socialImpact: `Substantial social value addressing critical operational inefficiency and resource sustainability.`,
        scalability: `Modular deployment design allows rapid replication across regional networks.`,
        implementation: hasDemo ? `Working interactive demo verified with baseline telemetry.` : `Early functional prototype requiring physical enclosure testing.`,
        researchStrength: hasPaper ? `Peer-reviewed publication or formal research paper attached.` : `Algorithm documentation complete; academic manuscript in preparation.`,
      },
    };
  }

  public addProject(newProjectData: Omit<InnovationProject, 'id' | 'aiScore' | 'viewsCount' | 'starsCount' | 'collaborationRequestsCount' | 'companyInterestCount' | 'createdAt'>): InnovationProject {
    const aiScore = this.calculateAiScore(newProjectData);
    const newProject: InnovationProject = {
      ...newProjectData,
      id: `inn-${Date.now()}`,
      aiScore,
      viewsCount: 1,
      starsCount: 1,
      collaborationRequestsCount: 0,
      companyInterestCount: 1,
      createdAt: new Date().toISOString().split('T')[0],
    };
    this.projects = [newProject, ...this.projects];
    return newProject;
  }

  public searchProjectsByQuery(query: string): InnovationProject[] {
    if (!query.trim()) return this.projects;
    const q = query.toLowerCase();
    return this.projects.filter((p) => {
      const inTitle = p.title.toLowerCase().includes(q);
      const inSummary = p.summary.toLowerCase().includes(q);
      const inProblem = p.problem.toLowerCase().includes(q);
      const inTech = p.technology.some((t) => t.toLowerCase().includes(q));
      const inCat = p.category.toLowerCase().includes(q);
      return inTitle || inSummary || inProblem || inTech || inCat;
    });
  }

  public filterInvestors(sector: string, stage: string): InvestorDeal[] {
    return this.deals.filter((d) => {
      const matchSector = sector === 'All' || d.category.toLowerCase().includes(sector.toLowerCase());
      const matchStage = stage === 'All' || d.stage === stage;
      return matchSector && matchStage;
    });
  }

  public getLiveMatches(projectTitle?: string): MatchResult[] {
    if (!projectTitle) return mockMatchResults;
    const matchedProject = this.projects.find((p) => p.title === projectTitle);
    if (!matchedProject) return mockMatchResults;

    return [
      {
        id: `match-custom-1`,
        projectTitle: matchedProject.title,
        targetEntity: 'AgroTech Industries (Challenge #1042)',
        targetType: 'Company',
        compatibilityScore: Math.min(97, matchedProject.aiScore.overall + 5),
        reasons: [
          `Strong technology alignment with ${matchedProject.technology.slice(0, 2).join(', ')}`,
          `Directly targets ${matchedProject.category} operational problem`,
          `Team of ${matchedProject.teamSize} ready for corporate pilot deployment`,
        ],
        actionLabel: 'Submit Challenge Entry',
      },
      {
        id: `match-custom-2`,
        projectTitle: matchedProject.title,
        targetEntity: 'Vanguard Agritech Fund',
        targetType: 'Investor',
        compatibilityScore: Math.min(94, matchedProject.aiScore.marketPotential + 2),
        reasons: [
          `Matches funding requirement: ${matchedProject.fundingRequired}`,
          `High overall AI Innovation score of ${matchedProject.aiScore.overall}/100`,
        ],
        actionLabel: 'Share Deal Memorandum',
      },
      {
        id: `match-custom-3`,
        projectTitle: matchedProject.title,
        targetEntity: 'NIT Autonomous Perception Lab',
        targetType: 'College Lab',
        compatibilityScore: Math.min(91, matchedProject.aiScore.technicalInnovation + 3),
        reasons: [
          `Access to shared NVIDIA DGX nodes and high-frequency testing equipment`,
          `Collaboration synergy with ongoing research papers`,
        ],
        actionLabel: 'Request Lab Space',
      },
    ];
  }
}

export const innovationEngine = new InnovationEngine();
