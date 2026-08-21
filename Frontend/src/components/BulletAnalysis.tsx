import React, { useState } from 'react';
import { 
  Award, 
  Copy, 
  Check, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  AlertCircle
} from 'lucide-react';
import type { BulletAnalysis as BulletAnalysisType } from '../types/analysis';
import { copyToClipboard } from '../utils/exportReport';

interface BulletAnalysisProps {
  score: number;
  bullets: BulletAnalysisType[];
}

export const BulletAnalysis: React.FC<BulletAnalysisProps> = ({ score, bullets }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyRewrite = async (bullet: BulletAnalysisType) => {
    const success = await copyToClipboard(bullet.rewrite);
    if (success) {
      setCopiedId(bullet.id);
      setTimeout(() => setCopiedId(null), 2200);
    }
  };

  return (
    <div id="bullet-quality-section" className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
      {/* Header */}
      <div 
        className="flex items-center justify-between cursor-pointer select-none"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold tracking-tight text-slate-900">
                Bullet Point Quality & STAR Rewrites
              </h3>
              <span className="font-mono text-xs font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                {score}/100
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Transform passive task statements into high-impact, measurable achievements
            </p>
          </div>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
          aria-label={isExpanded ? 'Collapse bullet analysis' : 'Expand bullet analysis'}
        >
          {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </button>
      </div>

      {isExpanded && (
        <div className="mt-6 pt-4 border-t border-slate-100 space-y-6">
          <div className="space-y-4">
            {bullets && bullets.length > 0 ? (
              bullets.map((bullet, idx) => {
                const isCopied = copiedId === bullet.id;

                return (
                  <div
                    key={bullet.id || idx}
                    className="rounded-2xl border border-slate-200 bg-slate-50/40 p-5 sm:p-6 transition hover:border-slate-300"
                  >
                    {/* Header tags */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/70">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-white font-mono text-xs font-bold">
                          {idx + 1}
                        </span>
                        <span className="rounded-md bg-rose-50 px-2 py-0.5 text-xs font-bold text-rose-700 border border-rose-200">
                          {bullet.issueTag}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        {bullet.impact} Priority
                      </span>
                    </div>

                    {/* Before & After Container (Side by side on desktop, stacked on mobile) */}
                    <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {/* Before / Original */}
                      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-slate-400"></span>
                            <span>Original Bullet</span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 font-normal italic leading-relaxed">
                            "{bullet.original}"
                          </p>
                        </div>

                        {/* Issue Diagnosis */}
                        <div className="mt-3 rounded-lg bg-rose-50/50 p-2.5 border border-rose-100 text-xs text-rose-900 flex items-start gap-2">
                          <AlertCircle className="h-3.5 w-3.5 text-rose-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold">Diagnosis: </span>
                            <span>{bullet.issue}</span>
                          </div>
                        </div>
                      </div>

                      {/* After / Rewrite */}
                      <div className="flex flex-col justify-between rounded-xl border border-emerald-200 bg-emerald-50/30 p-4 relative shadow-2xs">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                              <span>Suggested STAR Rewrite</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleCopyRewrite(bullet)}
                              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                                isCopied
                                  ? 'bg-emerald-600 text-white shadow-2xs'
                                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:text-slate-900 shadow-2xs'
                              }`}
                              title="Copy rewrite to clipboard"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="h-3 w-3" />
                                  <span>Copied!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3 text-slate-400" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-900 font-medium leading-relaxed">
                            "{bullet.rewrite}"
                          </p>
                        </div>

                        {/* Why this works */}
                        <div className="mt-3 rounded-lg bg-white/80 p-2.5 border border-emerald-200/60 text-xs text-slate-700 flex items-start gap-2">
                          <ArrowRight className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold text-emerald-950">Why this works: </span>
                            <span>{bullet.reasoning}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="rounded-xl bg-emerald-50/60 p-5 text-center border border-emerald-200/80">
                <p className="font-bold text-emerald-900 text-sm">
                  ✓ High-quality experience bullets detected across experience sections.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
