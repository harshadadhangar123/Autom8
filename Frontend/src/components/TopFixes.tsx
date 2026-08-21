import React from 'react';
import { Sparkles, AlertTriangle, Zap } from 'lucide-react';
import type { TopFix } from '../types/analysis';

interface TopFixesProps {
  fixes: TopFix[];
}

export const TopFixes: React.FC<TopFixesProps> = ({ fixes }) => {
  if (!fixes || fixes.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600 border border-amber-200">
            <Zap className="h-4 w-4 fill-amber-500 text-amber-500" />
          </div>
          <div>
            <h3 className="text-lg font-bold tracking-tight text-slate-900">
              Top Priority Fixes
            </h3>
            <p className="text-xs text-slate-500">
              Ranked by projected impact on ATS passing rate & recruiter callback odds
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 self-start sm:self-auto border border-slate-200">
          <Sparkles className="h-3 w-3 text-indigo-600" />
          {fixes.length} Action Items
        </span>
      </div>

      <div className="mt-6 space-y-4">
        {fixes.map((fix) => {
          const isHigh = fix.impact === 'High';
          const isMedium = fix.impact === 'Medium';

          return (
            <div
              key={fix.id || fix.rank}
              className="group relative flex flex-col sm:flex-row sm:items-start gap-4 rounded-xl border border-slate-200/80 bg-slate-50/40 p-4 sm:p-5 transition hover:border-slate-300 hover:bg-slate-50"
            >
              {/* Rank Number Pill */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 font-mono text-sm font-bold text-white shadow-sm ring-1 ring-slate-800">
                {String(fix.rank).padStart(2, '0')}
              </div>

              {/* Fix Details */}
              <div className="flex-1 space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    {fix.title}
                  </h4>
                  <span
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold border ${
                      isHigh
                        ? 'bg-rose-50 text-rose-700 border-rose-200'
                        : isMedium
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    <AlertTriangle className="h-3 w-3" />
                    {fix.impact} Impact
                  </span>
                  {fix.category && (
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                      {fix.category}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {fix.explanation}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
