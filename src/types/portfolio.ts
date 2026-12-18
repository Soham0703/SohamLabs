export type ProjectSlug =
  | "sentinelai"
  | "visionguard-ai"
  | "neuralsearch"
  | "predictiq"
  | "scholargpt";

export interface HighlightStat {
  label: string;
  value: string;
  detail: string;
}

export interface FocusArea {
  title: string;
  description: string;
  icon: "cpu" | "layers" | "shield" | "terminal";
}

export interface ProfileData {
  brandName: string;
  ownerName: string;
  roleTitle: string;
  headline: string;
  subheadline: string;
  location: string;
  availabilityText: string | null;
  isAvailable: boolean;
  aboutIntro: string;
  aboutDetails: string[];
  focusAreas: FocusArea[];
  heroHighlights: HighlightStat[];
  email: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  resumePublicPath: string;
  resumeFileName: string;
  qualificationSummary: string[];
}

export interface SkillItem {
  name: string;
  context: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface ProjectMetric {
  label: string;
  value: string;
  context: string;
}

export interface ArchitectureStage {
  step: string;
  title: string;
  component: string;
  details: string[];
}

export interface ProjectDeepDive {
  businessContext: string;
  datasetAndProcessing: string;
  featureEngineering: string;
  modelArchitecture: string;
  evaluationMethodology: string;
  engineeringTradeoffs: string;
  deploymentStack: string;
  limitationsAndFuture: string[];
}

export interface ProjectItem {
  slug: ProjectSlug;
  index: string;
  title: string;
  subtitle: string;
  domain: string;
  statusLabel: string;
  problemStatement: string;
  implementationSummary: string;
  technologies: string[];
  metrics: ProjectMetric[];
  testSummary: string;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  demoStatusNote: string;
  recommendedPlatform: string;
  architectureStages: ArchitectureStage[];
  deepDive: ProjectDeepDive;
}

export interface ExperienceOutcome {
  project: string;
  result: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  mode: string;
  period: string;
  summary: string;
  highlights: string[];
  outcomes: ExperienceOutcome[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  summary: string;
  coursework: string[];
  certifications: string[];
  achievements: string[];
  isPlaceholder?: boolean;
}
