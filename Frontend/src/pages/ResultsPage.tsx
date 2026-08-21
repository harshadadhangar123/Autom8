import React from 'react';
import { 
  FileText, 
  RotateCcw, 
  Sparkles, 
  Briefcase, 
  Calendar, 
  Printer, 
  Copy, 
  Check, 
  ArrowLeft 
} from 'lucide-react';
import type { AnalysisResult } from '../types/analysis';
import { ScoreCard } from '../components/ScoreCard';
import { CategoryBreakdown } from '../components/CategoryBreakdown';
import { TopFixes } from '../components/TopFixes';
import { ATSSection } from '../components/ATSSection';
import { KeywordMatch } from '../components/KeywordMatch';
import { SectionCompleteness } from '../components/SectionCompleteness';
import { BulletAnalysis } from '../components/BulletAnalysis';
import { ExportActions } from '../components/ExportActions';
import { generateMarkdownReport, copyToClipboard, triggerPrintReport } from '../utils/exportReport';

interface ResultsPageProps {
  result: AnalysisResult;
  onAnalyzeAnother: () => void;
  onOpenHowScoringWorks: () => void;
  onAddJobDescriptionClick?: () => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({
  result,
  onAnalyzeAnother,
  onOpenHowScoringWorks,
  onAddJobDescriptionClick,
}) => {
  const [headerCopied, setHeaderCopied] = React.useState(false);

  const handleHeaderCopy = async () => {
    const md = generateMarkdownReport(result);
    const success = await copyToClipboard(md);
    if (success) {
      setHeaderCopied(true);
      setTimeout(() => setHeaderCopied(false), 2200);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const dateFormatted = new Date(result.metadata.analyzedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 space-y-8 print:p-0 print:m-0 print:max-w-none">
      {/* Results Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 pb-6 no-print">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onAnalyzeAnother}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 transition mr-2"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700 border border-indigo-200">
              <Sparkles className="h-3 w-3" />
              Diagnostic Complete
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Resume Analysis Report
          </h1>

          {/* Metadata chips */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <FileText className="h-3.5 w-3.5 text-slate-400" />
              <strong className="truncate max-w-[200px]" title={result.metadata.fileName}>
                {result.metadata.fileName}
              </strong>
            </span>

            <span className="text-slate-300">•</span>

            {result.metadata.hasJobDescription ? (
              <span className="flex items-center gap-1.5 text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                <Briefcase className="h-3 w-3 text-emerald-600" />
                <span>Job Description Matched</span>
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                <span>General ATS Audit (No JD)</span>
              </span>
            )}

            <span className="text-slate-300">•</span>

            <span className="flex items-center gap-1 text-slate-400">
              <Calendar className="h-3 w-3" />
              <span>{dateFormatted}</span>
            </span>
          </div>
        </div>

        {/* Quick Header Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleHeaderCopy}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition border shadow-2xs ${
              headerCopied
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
            }`}
            title="Copy markdown analysis"
          >
            {headerCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-400" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={triggerPrintReport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-2xs transition"
            title="Print or Export PDF"
          >
            <Printer className="h-3.5 w-3.5 text-slate-400" />
            <span>PDF</span>
          </button>

          <button
            type="button"
            onClick={onAnalyzeAnother}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-600 transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>New Analysis</span>
          </button>
        </div>
      </div>

      {/* 1. Overall Score Card */}
      <ScoreCard
        score={result.overallScore}
        verdict={result.verdict}
        summary={result.summary}
        onOpenHowScoringWorks={onOpenHowScoringWorks}
      />

      {/* 2. Category Breakdown Bars */}
      <CategoryBreakdown
        categories={result.categories}
        hasJobDescription={result.metadata.hasJobDescription}
        onScrollToSection={scrollToSection}
      />

      {/* 3. Top 3 Ranked Fixes */}
      <TopFixes fixes={result.topFixes} />

      {/* 4. ATS Formatting Diagnostic */}
      <ATSSection
        score={result.categories.atsFormatting.score}
        issues={result.categories.atsFormatting.issues}
      />

      {/* 5. Keyword & Skill Match Diagnostic */}
      <KeywordMatch
        score={result.categories.keywordMatch.score}
        matchRate={result.categories.keywordMatch.matchRate}
        matched={result.categories.keywordMatch.matched}
        missing={result.categories.keywordMatch.missing}
        suggestedSkills={result.categories.keywordMatch.suggestedSkills}
        hasJobDescription={result.metadata.hasJobDescription}
        onAddJobDescriptionClick={onAddJobDescriptionClick}
      />

      {/* 6. Section Completeness Checklist */}
      <SectionCompleteness
        score={result.categories.sectionCompleteness.score}
        present={result.categories.sectionCompleteness.present}
        missing={result.categories.sectionCompleteness.missing}
        details={result.categories.sectionCompleteness.details}
      />

      {/* 7. Bullet Quality & Before/After Rewrites */}
      <BulletAnalysis
        score={result.categories.bulletQuality.score}
        bullets={result.categories.bulletQuality.bullets}
      />

      {/* 8. Export & Bottom CTA Card */}
      <ExportActions
        result={result}
        onAnalyzeAnother={onAnalyzeAnother}
      />
    </div>
  );
};
