import React from 'react';
import { 
  ShieldCheck, 
  Target, 
  Award, 
  Sparkles, 
  ArrowRight, 
  Lock 
} from 'lucide-react';
import { ResumeUploader } from '../components/ResumeUploader';
import { JobDescriptionInput } from '../components/JobDescriptionInput';
import { AnalyzeButton } from '../components/AnalyzeButton';
import { ErrorBanner } from '../components/ErrorBanner';

interface UploadPageProps {
  selectedFile: File | null;
  onFileSelect: (file: File | null) => void;
  jobDescription: string;
  onJobDescriptionChange: (jd: string) => void;
  onAnalyze: () => void;
  validationError: string | null;
  setValidationError: (err: string | null) => void;
  apiError: string | null;
  setApiError: (err: string | null) => void;
  onUseSampleResume: () => void;
  onOpenHowScoringWorks: () => void;
}

export const UploadPage: React.FC<UploadPageProps> = ({
  selectedFile,
  onFileSelect,
  jobDescription,
  onJobDescriptionChange,
  onAnalyze,
  validationError,
  setValidationError,
  apiError,
  setApiError,
  onUseSampleResume,
  onOpenHowScoringWorks,
}) => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        {/* Trust Pill */}
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold text-indigo-700 border border-indigo-200/80 shadow-2xs">
          <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
          <span>ATS + Recruiter-focused analysis</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
          Know exactly what’s holding your resume back.
        </h1>

        {/* Supporting Subtext */}
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Upload your resume and get an ATS-focused breakdown of formatting, keywords, sections, and bullet points in under 30 seconds.
        </p>

        {/* Value Highlights */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs font-medium text-slate-600">
          <span className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-2xs">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            ATS Parseability Check
          </span>
          <span className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-2xs">
            <Target className="h-3.5 w-3.5 text-emerald-600" />
            Keyword Gap Analysis
          </span>
          <span className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-2xs">
            <Award className="h-3.5 w-3.5 text-emerald-600" />
            STAR Bullet Rewrites
          </span>
        </div>
      </div>

      {/* Main Form Card Container */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 md:p-10 shadow-sm space-y-8">
        {/* Error Notification if any */}
        {apiError && (
          <ErrorBanner
            message={apiError}
            onRetry={onAnalyze}
            onDismiss={() => setApiError(null)}
          />
        )}

        {/* 1. Resume Uploader */}
        <ResumeUploader
          selectedFile={selectedFile}
          onFileSelect={onFileSelect}
          validationError={validationError}
          setValidationError={setValidationError}
          onUseSampleResume={onUseSampleResume}
        />

        {/* 2. Optional Job Description Input */}
        <div className="pt-2 border-t border-slate-100">
          <JobDescriptionInput
            value={jobDescription}
            onChange={onJobDescriptionChange}
          />
        </div>

        {/* 3. Primary CTA Button */}
        <div className="pt-2">
          <AnalyzeButton
            onClick={onAnalyze}
            disabled={!selectedFile}
            isLoading={false}
          />
        </div>
      </div>

      {/* How it Works / Trust Breakdown Section */}
      <div id="how-it-works" className="space-y-6 pt-6">
        <div className="text-center space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            How ResumeAI Diagnoses Your Resume
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            A comprehensive 4-pillar analysis engineered around modern hiring algorithms
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 font-mono font-bold text-sm">
              01
            </div>
            <h3 className="font-bold text-slate-900 text-base">
              1. Upload & Match
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Upload your PDF or DOCX file. Optionally paste a job description to calculate exact technical keyword overlap and role alignment.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 font-mono font-bold text-sm">
              02
            </div>
            <h3 className="font-bold text-slate-900 text-base">
              2. 4-Pillar Diagnostic
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Our diagnostic engine evaluates ATS formatting parseability, keyword match rates, quantifiable bullet quality, and section presence.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700 font-mono font-bold text-sm">
              03
            </div>
            <h3 className="font-bold text-slate-900 text-base">
              3. Actionable Rewrites
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Get ranked high-impact fixes, instant before/after STAR bullet rewrites with 1-click copy, and an exportable report.
            </p>
          </div>
        </div>

        {/* Security & Privacy Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-slate-900 p-6 text-white shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-indigo-400">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm">Privacy & Security First</h4>
              <p className="text-xs text-slate-400">
                Your resume is processed in memory for live diagnostic scoring and is not stored long-term.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenHowScoringWorks}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 hover:text-white transition shrink-0 underline"
          >
            <span>Learn about scoring criteria</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
