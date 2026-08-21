import type { AnalysisResult, AnalysisStage } from '../types/analysis';
import { getMockAnalysis } from '../data/mockData';

const N8N_WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL as string | undefined;
const FORCE_MOCK = import.meta.env.VITE_USE_MOCK_API === 'true' || !N8N_WEBHOOK_URL;

/**
 * Normalization layer: safely adapts raw n8n or third-party responses into the
 * strict AnalysisResult schema required by the UI components.
 */
export function normalizeAnalysisResponse(
  raw: any,
  fileName: string,
  fileSizeBytes: number,
  hasJobDescription: boolean
): AnalysisResult {
  if (!raw || typeof raw !== 'object') {
    return getMockAnalysis(fileName, fileSizeBytes, hasJobDescription);
  }

  // If already matches our canonical shape
  if (raw.overallScore !== undefined && raw.categories && raw.topFixes) {
    return {
      ...raw,
      metadata: {
        fileName: raw.metadata?.fileName || fileName,
        fileSizeBytes: raw.metadata?.fileSizeBytes || fileSizeBytes,
        analyzedAt: raw.metadata?.analyzedAt || new Date().toISOString(),
        hasJobDescription: raw.metadata?.hasJobDescription ?? hasJobDescription,
        jobTitle: raw.metadata?.jobTitle,
        wordCount: raw.metadata?.wordCount || 450,
        estimatedReadTimeMinutes: raw.metadata?.estimatedReadTimeMinutes || 1.5,
      },
    };
  }

  // Normalize snake_case or variant n8n response structures
  const overallScore = Number(raw.overall_score ?? raw.overallScore ?? raw.score ?? 75);
  const verdict = raw.verdict ?? (overallScore >= 85 ? 'Strong foundation with room to improve' : 'Several important improvements recommended');

  return {
    id: raw.id || `eval_${Date.now().toString(36)}`,
    overallScore,
    verdict,
    summary: raw.summary || raw.executive_summary || 'Analysis complete with structured category findings.',
    categories: {
      atsFormatting: {
        score: Number(raw.categories?.atsFormatting?.score ?? raw.ats_score ?? 80),
        status: raw.categories?.atsFormatting?.status ?? 'good',
        summary: raw.categories?.atsFormatting?.summary ?? 'Formatting evaluated for ATS readability.',
        issues: raw.categories?.atsFormatting?.issues ?? raw.ats_issues ?? [],
      },
      keywordMatch: {
        score: hasJobDescription ? Number(raw.categories?.keywordMatch?.score ?? raw.keyword_score ?? 70) : null,
        matchRate: hasJobDescription ? Number(raw.categories?.keywordMatch?.matchRate ?? raw.match_rate ?? 70) : null,
        status: hasJobDescription ? (raw.categories?.keywordMatch?.status ?? 'warning') : 'unavailable',
        matched: raw.categories?.keywordMatch?.matched ?? raw.matched_keywords ?? [],
        missing: raw.categories?.keywordMatch?.missing ?? raw.missing_keywords ?? [],
        suggestedSkills: raw.categories?.keywordMatch?.suggestedSkills ?? raw.suggested_skills ?? [],
      },
      bulletQuality: {
        score: Number(raw.categories?.bulletQuality?.score ?? raw.bullet_score ?? 72),
        status: raw.categories?.bulletQuality?.status ?? 'warning',
        summary: raw.categories?.bulletQuality?.summary ?? 'Bullet points analyzed for action verbs and quantifiable results.',
        bullets: raw.categories?.bulletQuality?.bullets ?? raw.bullets ?? [],
      },
      sectionCompleteness: {
        score: Number(raw.categories?.sectionCompleteness?.score ?? raw.section_score ?? 90),
        status: raw.categories?.sectionCompleteness?.status ?? 'good',
        present: raw.categories?.sectionCompleteness?.present ?? raw.present_sections ?? ['Contact Information', 'Experience', 'Education', 'Skills'],
        missing: raw.categories?.sectionCompleteness?.missing ?? raw.missing_sections ?? [],
        details: raw.categories?.sectionCompleteness?.details ?? [],
      },
    },
    topFixes: raw.topFixes ?? raw.top_fixes ?? [],
    metadata: {
      fileName,
      fileSizeBytes,
      analyzedAt: new Date().toISOString(),
      hasJobDescription,
      jobTitle: raw.metadata?.jobTitle || (hasJobDescription ? 'Target Role' : undefined),
      wordCount: raw.metadata?.wordCount || 450,
      estimatedReadTimeMinutes: raw.metadata?.estimatedReadTimeMinutes || 1.5,
    },
  };
}

export interface AnalyzeOptions {
  file: File;
  jobDescription?: string;
  onStageChange?: (stage: AnalysisStage) => void;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Main service method to analyze a resume.
 * Dispatches to either the mock simulator or live n8n webhook based on environment config.
 */
export async function analyzeResume({
  file,
  jobDescription,
  onStageChange,
}: AnalyzeOptions): Promise<AnalysisResult> {
  const hasJd = Boolean(jobDescription && jobDescription.trim().length > 0);

  // Staged progress simulation function
  const runStages = async () => {
    const stages: AnalysisStage[] = [
      'uploading',
      'extracting',
      'checking_ats',
      'analyzing_keywords',
      'reviewing_bullets',
      'preparing_report',
    ];

    for (const stage of stages) {
      if (onStageChange) onStageChange(stage);
      // Realistic brief pause for each stage
      await sleep(650);
    }
  };

  if (FORCE_MOCK) {
    await runStages();
    if (onStageChange) onStageChange('complete');
    return getMockAnalysis(file.name, file.size, hasJd);
  }

  // Live n8n webhook integration
  try {
    if (onStageChange) onStageChange('uploading');

    const formData = new FormData();
    formData.append('file', file);
    if (hasJd && jobDescription) {
      formData.append('jobDescription', jobDescription.trim());
    }

    // Run stage simulation in parallel while waiting for the webhook
    const stagesPromise = runStages();

    const response = await fetch(N8N_WEBHOOK_URL!, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Analysis failed with status code ${response.status}: ${response.statusText}`);
    }

    const rawData = await response.json();
    await stagesPromise; // Ensure user saw the diagnostic stages
    if (onStageChange) onStageChange('complete');

    return normalizeAnalysisResponse(rawData, file.name, file.size, hasJd);
  } catch (error: any) {
    if (onStageChange) onStageChange('error');
    console.error('[analyzerApi] Analysis failed:', error);
    throw new Error(error?.message || 'Unable to connect to the analysis service. Please try again.');
  }
}

export function isMockMode(): boolean {
  return FORCE_MOCK;
}
