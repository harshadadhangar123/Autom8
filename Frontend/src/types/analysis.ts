export type Severity = 'good' | 'warning' | 'critical';
export type ImpactLevel = 'High' | 'Medium' | 'Low';

export interface AtsIssue {
  id: string;
  category: 'layout' | 'typography' | 'structure' | 'graphics' | 'parsing';
  severity: Severity;
  title: string;
  explanation: string;
  recommendation: string;
}

export interface BulletAnalysis {
  id: string;
  original: string;
  issue: string;
  issueTag: 'No Measurable Result' | 'Weak Action Verb' | 'Too Vague' | 'Passive Voice' | 'Missing Context' | 'Formatting Clutter';
  rewrite: string;
  reasoning: string;
  impact: ImpactLevel;
}

export interface TopFix {
  id: string;
  rank: number;
  title: string;
  explanation: string;
  impact: ImpactLevel;
  category: 'ATS' | 'Keywords' | 'Bullets' | 'Sections';
}

export interface SectionDetail {
  name: string;
  found: boolean;
  notes?: string;
}

export interface CategoryBreakdownData {
  atsFormatting: {
    score: number;
    status: 'good' | 'warning' | 'critical';
    summary: string;
    issues: AtsIssue[];
  };
  keywordMatch: {
    score: number | null;
    matchRate: number | null;
    status: 'good' | 'warning' | 'critical' | 'unavailable';
    matched: string[];
    missing: string[];
    suggestedSkills?: string[];
  };
  bulletQuality: {
    score: number;
    status: 'good' | 'warning' | 'critical';
    summary: string;
    bullets: BulletAnalysis[];
  };
  sectionCompleteness: {
    score: number;
    status: 'good' | 'warning' | 'critical';
    present: string[];
    missing: string[];
    details: SectionDetail[];
  };
}

export interface AnalysisResult {
  id: string;
  overallScore: number;
  verdict: string;
  summary: string;
  categories: CategoryBreakdownData;
  topFixes: TopFix[];
  metadata: {
    fileName: string;
    fileSizeBytes: number;
    analyzedAt: string;
    hasJobDescription: boolean;
    jobTitle?: string;
    wordCount?: number;
    estimatedReadTimeMinutes?: number;
  };
}

export type AnalysisStage = 
  | 'idle'
  | 'uploading'
  | 'extracting'
  | 'checking_ats'
  | 'analyzing_keywords'
  | 'reviewing_bullets'
  | 'preparing_report'
  | 'complete'
  | 'error';

export interface StageInfo {
  stage: AnalysisStage;
  label: string;
  description: string;
  progressPercent: number;
}
