export type InnovationStage = 'IDEA' | 'PROTOTYPE' | 'MVP' | 'PILOT' | 'DEPLOYED' | 'STARTUP';

export interface VerifiedBadges {
  studentVerified: boolean;
  collegeVerified: boolean;
  demoVerified: boolean;
  githubVerified: boolean;
  facultyVerified: boolean;
  patentVerified: boolean;
  researchVerified: boolean;
  companyVerified: boolean;
}

export interface AiScoreBreakdown {
  technicalInnovation: number;
  marketPotential: number;
  socialImpact: number;
  scalability: number;
  implementation: number;
  researchStrength: number;
  overall: number;
  explanations: {
    technicalInnovation: string;
    marketPotential: string;
    socialImpact: string;
    scalability: string;
    implementation: string;
    researchStrength: string;
  };
}

export interface StudentProfile {
  id: string;
  name: string;
  avatar: string;
  tagline: string;
  college: string;
  department: string;
  graduationYear: number;
  projectsCount: number;
  innovationsCount: number;
  researchPapersCount: number;
  githubReposCount: number;
  patentsCount: number;
  hackathonsCount: number;
  skills: string[];
  teamMembersCount: number;
  industryInterest: string;
  bio: string;
  badges: VerifiedBadges;
  passportId: string;
}

export interface InnovationProject {
  id: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  demoUrl?: string;
  repoUrl?: string;
  architectureDiagram?: string;
  technology: string[];
  teamSize: number;
  researchPaper?: string;
  prototypeDetails: string;
  estimatedMarket: string;
  fundingRequired: string;
  stage: InnovationStage;
  aiScore: AiScoreBreakdown;
  author: {
    name: string;
    role: string;
    avatar: string;
    college: string;
  };
  badges: Partial<VerifiedBadges>;
  viewsCount: number;
  starsCount: number;
  collaborationRequestsCount: number;
  companyInterestCount: number;
  category: 'Agritech' | 'Healthcare' | 'Climate' | 'EdTech' | 'Cybersecurity' | 'Robotics';
  createdAt: string;
}

export interface CompanyChallenge {
  id: string;
  companyName: string;
  companyLogo: string;
  title: string;
  problem: string;
  reward: string;
  pilotOpportunity: boolean;
  technology: string[];
  deadline: string;
  submissionsCount: number;
  category: string;
}

export interface InvestorDeal {
  id: string;
  title: string;
  category: string;
  fundingRequested: string;
  stage: InnovationStage;
  geography: string;
  ipStatus: string;
  socialImpactScore: number;
  traction: string;
  teamSize: number;
  leadStudent: string;
  college: string;
  summary: string;
  verifiedPatent: boolean;
}

export interface CollegeLab {
  id: string;
  collegeName: string;
  labName: string;
  department: string;
  researchFocus: string[];
  sharedEquipment: string[];
  facultyLead: string;
  openCollaborationsCount: number;
  location: string;
}

export interface GraphNode {
  id: string;
  label: string;
  type: 'Student' | 'Project' | 'College' | 'Company' | 'Challenge' | 'Investor' | 'Research';
  subtext: string;
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  color?: string;
}

export interface GraphLink {
  source: string;
  target: string;
  relation: string;
}

export interface MatchResult {
  id: string;
  projectTitle: string;
  targetEntity: string;
  targetType: 'Company' | 'Investor' | 'College Lab' | 'Researcher' | 'Teammate';
  compatibilityScore: number;
  reasons: string[];
  actionLabel: string;
}
