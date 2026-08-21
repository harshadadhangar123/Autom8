import React from 'react';
import { 
  CheckCircle2, 
  Loader2, 
  UploadCloud, 
  FileSearch, 
  ShieldCheck, 
  Target, 
  Award, 
  FileCheck2,
  Clock
} from 'lucide-react';
import type { AnalysisStage } from '../types/analysis';

interface AnalysisProgressProps {
  currentStage: AnalysisStage;
  fileName: string;
  hasJobDescription: boolean;
}

interface StageStep {
  id: AnalysisStage;
  title: string;
  subtitle: string;
  icon: React.ElementType;
}

const STAGES: StageStep[] = [
  {
    id: 'uploading',
    title: 'Uploading resume...',
    subtitle: 'Sending document securely to parsing buffer',
    icon: UploadCloud,
  },
  {
    id: 'extracting',
    title: 'Extracting resume text...',
    subtitle: 'Parsing layout hierarchy, contact links, and sections',
    icon: FileSearch,
  },
  {
    id: 'checking_ats',
    title: 'Checking ATS compatibility...',
    subtitle: 'Scanning for table layouts, fonts, columns, and unreadable objects',
    icon: ShieldCheck,
  },
  {
    id: 'analyzing_keywords',
    title: 'Analyzing skills and keywords...',
    subtitle: 'Cross-referencing technical skills, tools, and domain keywords',
    icon: Target,
  },
  {
    id: 'reviewing_bullets',
    title: 'Reviewing bullet points...',
    subtitle: 'Evaluating action verbs, clarity, and quantifiable STAR outcomes',
    icon: Award,
  },
  {
    id: 'preparing_report',
    title: 'Preparing your report...',
    subtitle: 'Synthesizing category scores, recommendations, and rewrites',
    icon: FileCheck2,
  },
];

export const AnalysisProgress: React.FC<AnalysisProgressProps> = ({
  currentStage,
  fileName,
  hasJobDescription,
}) => {
  const stageOrder: AnalysisStage[] = [
    'uploading',
    'extracting',
    'checking_ats',
    'analyzing_keywords',
    'reviewing_bullets',
    'preparing_report',
    'complete',
  ];

  const currentIndex = stageOrder.indexOf(currentStage);
  const currentStepIndex = Math.min(Math.max(0, currentIndex), STAGES.length - 1);
  const percent = Math.min(100, Math.round(((currentStepIndex + 0.6) / STAGES.length) * 100));

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 mb-1">
            <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Analyzing your resume...
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto truncate" title={fileName}>
            Processing <span className="font-semibold text-slate-700">{fileName}</span>
            {hasJobDescription && <span> against target job description</span>}
          </p>
        </div>

        {/* Dynamic Progress Bar */}
        <div className="mt-8 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
            <span>Diagnostic Pipeline</span>
            <span className="font-mono text-indigo-600">{percent}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-slate-900 via-indigo-700 to-indigo-500 transition-all duration-500 ease-out"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* 6 Diagnostic Stages */}
        <div className="mt-8 divide-y divide-slate-100">
          {STAGES.map((step, idx) => {
            const isFinished = idx < currentStepIndex;
            const isActive = idx === currentStepIndex;
            const Icon = step.icon;

            return (
              <div
                key={step.id}
                className={`flex items-start gap-4 py-3.5 transition-all duration-300 ${
                  isActive
                    ? 'opacity-100 bg-indigo-50/40 -mx-4 px-4 rounded-xl'
                    : isFinished
                    ? 'opacity-80'
                    : 'opacity-40'
                }`}
              >
                {/* State Icon */}
                <div className="shrink-0 mt-0.5">
                  {isFinished ? (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 border border-emerald-200">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                  ) : isActive ? (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-white shadow-sm ring-4 ring-indigo-100 animate-pulse">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                  ) : (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-400 border border-slate-200">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p
                      className={`text-xs sm:text-sm font-semibold ${
                        isActive
                          ? 'text-indigo-950 font-bold'
                          : isFinished
                          ? 'text-slate-700'
                          : 'text-slate-400'
                      }`}
                    >
                      {step.title}
                    </p>
                    {isActive && (
                      <span className="inline-flex items-center rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-800">
                        In progress
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-500 truncate mt-0.5">
                    {step.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-500 border border-slate-100">
          <Clock className="h-4 w-4 text-slate-400" />
          <span>This usually takes less than 30 seconds.</span>
        </div>
      </div>
    </div>
  );
};
