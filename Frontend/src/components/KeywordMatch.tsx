import React, { useState } from 'react';
import { 
  Target, 
  Check, 
  Plus, 
  ChevronDown, 
  ChevronUp, 
  FileQuestion, 
  Sparkles, 
  ArrowRight 
} from 'lucide-react';

interface KeywordMatchProps {
  score: number | null;
  matchRate: number | null;
  matched: string[];
  missing: string[];
  suggestedSkills?: string[];
  hasJobDescription: boolean;
  onAddJobDescriptionClick?: () => void;
}

export const KeywordMatch: React.FC<KeywordMatchProps> = ({
  score,
  matchRate,
  matched,
  missing,
  suggestedSkills,
  hasJobDescription,
  onAddJobDescriptionClick,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div id="keyword-match-section" className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
      {/* Header */}
      <div 
        className="flex items-center justify-between cursor-pointer select-none"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold tracking-tight text-slate-900">
                Keyword & Skill Match
              </h3>
              {hasJobDescription && score !== null && (
                <span className="font-mono text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  {matchRate || score}% Match
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">
              {hasJobDescription
                ? 'Direct alignment between target role requirements and your resume'
                : 'Role-specific keyword scoring against job requirements'}
            </p>
          </div>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
          aria-label={isExpanded ? 'Collapse keyword section' : 'Expand keyword section'}
        >
          {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </button>
      </div>

      {isExpanded && (
        <div className="mt-6 pt-4 border-t border-slate-100 space-y-6">
          {hasJobDescription && score !== null ? (
            <>
              {/* Score / Ratio Overview */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl bg-slate-50 p-4 border border-slate-200/80">
                <div className="space-y-1 text-center sm:text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Target Role Keyword Coverage
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Your resume includes <strong className="text-emerald-700">{matched.length}</strong> matching core skills and is missing <strong className="text-amber-700">{missing.length}</strong> high-frequency terms.
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <span className="text-2xl font-extrabold text-slate-900 font-mono">
                      {matchRate || score}%
                    </span>
                    <p className="text-[10px] text-slate-400 uppercase font-semibold">Match Rate</p>
                  </div>
                </div>
              </div>

              {/* Matched Keywords */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                    <span>Matched Keywords ({matched.length})</span>
                  </h4>
                  <span className="text-[11px] text-slate-400">Found in resume text</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {matched.map((kw, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50/80 px-2.5 py-1 text-xs font-semibold text-emerald-800 border border-emerald-200/90 shadow-2xs"
                    >
                      <Check className="h-3 w-3 text-emerald-600" />
                      <span>{kw}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Keywords */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-amber-500"></span>
                    <span>Missing / High-Value Target Keywords ({missing.length})</span>
                  </h4>
                  <span className="text-[11px] text-amber-700 font-medium">Recommended to add</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {missing.map((kw, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50/80 px-2.5 py-1 text-xs font-semibold text-amber-800 border border-amber-200/90 shadow-2xs"
                    >
                      <Plus className="h-3 w-3 text-amber-600" />
                      <span>{kw}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Suggested Skills / Actionable integration note */}
              {suggestedSkills && suggestedSkills.length > 0 && (
                <div className="rounded-xl bg-indigo-50/50 p-4 border border-indigo-100 text-xs text-indigo-950 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-indigo-900">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                    <span>How to incorporate missing keywords naturally:</span>
                  </div>
                  <ul className="list-disc list-inside space-y-0.5 text-slate-700 text-[11px]">
                    {suggestedSkills.map((skill, idx) => (
                      <li key={idx}>Integrate <strong>{skill}</strong> into your project descriptions or skills taxonomy.</li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          ) : (
            /* Explicit Empty State when No JD was provided */
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-6 sm:p-8 text-center space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-400 border border-slate-200 mx-auto shadow-2xs">
                <FileQuestion className="h-6 w-6 text-slate-400" />
              </div>
              <div className="space-y-1 max-w-md mx-auto">
                <h4 className="font-bold text-slate-800 text-sm sm:text-base">
                  Keyword matching unavailable
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Add a job description to compare your resume against a specific role and unlock keyword match percentage, missing technical skills, and ATS alignment.
                </p>
              </div>

              {onAddJobDescriptionClick && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onAddJobDescriptionClick}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-600 transition"
                  >
                    <span>Analyze with Job Description</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
