import React from 'react';
import { ShieldCheck, Target, Award, Layers, AlertCircle, ArrowUpRight } from 'lucide-react';
import type { CategoryBreakdownData } from '../types/analysis';
import { getScoreDetails } from '../utils/formatters';

interface CategoryBreakdownProps {
  categories: CategoryBreakdownData;
  hasJobDescription: boolean;
  onScrollToSection?: (sectionId: string) => void;
}

export const CategoryBreakdown: React.FC<CategoryBreakdownProps> = ({
  categories,
  hasJobDescription,
  onScrollToSection,
}) => {
  const items = [
    {
      id: 'ats-formatting-section',
      title: 'ATS Formatting',
      score: categories.atsFormatting.score,
      maxScore: 100,
      icon: ShieldCheck,
      status: categories.atsFormatting.status,
      summary: categories.atsFormatting.summary,
      unavailable: false,
    },
    {
      id: 'keyword-match-section',
      title: 'Keyword Match',
      score: categories.keywordMatch.score,
      maxScore: 100,
      icon: Target,
      status: categories.keywordMatch.status,
      summary: hasJobDescription
        ? `${categories.keywordMatch.matched.length} matched / ${categories.keywordMatch.missing.length} missing`
        : 'Requires job description',
      unavailable: !hasJobDescription || categories.keywordMatch.score === null,
    },
    {
      id: 'bullet-quality-section',
      title: 'Bullet Quality',
      score: categories.bulletQuality.score,
      maxScore: 100,
      icon: Award,
      status: categories.bulletQuality.status,
      summary: categories.bulletQuality.summary,
      unavailable: false,
    },
    {
      id: 'section-completeness-section',
      title: 'Section Completeness',
      score: categories.sectionCompleteness.score,
      maxScore: 100,
      icon: Layers,
      status: categories.sectionCompleteness.status,
      summary: `${categories.sectionCompleteness.present.length} detected / ${categories.sectionCompleteness.missing.length} missing`,
      unavailable: false,
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
          Category Diagnostics
        </h3>
        <span className="text-xs text-slate-400">Click any card to jump to details</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item) => {
          const Icon = item.icon;
          const score = item.score ?? 0;
          const details = getScoreDetails(score);

          return (
            <div
              key={item.id}
              onClick={() => onScrollToSection && onScrollToSection(item.id)}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition hover:border-indigo-200 hover:shadow-md cursor-pointer"
            >
              {/* Header */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-bold text-slate-800 group-hover:text-indigo-900 transition">
                      {item.title}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                </div>

                {/* Score & Progress */}
                <div>
                  {!item.unavailable ? (
                    <>
                      <div className="flex items-baseline justify-between">
                        <div className="flex items-baseline gap-1 font-mono">
                          <span className="text-2xl font-bold text-slate-900">{score}</span>
                          <span className="text-xs text-slate-400">/100</span>
                        </div>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-semibold border ${details.badgeBg} ${details.badgeText} ${details.badgeBorder}`}
                        >
                          {details.label}
                        </span>
                      </div>

                      {/* Horizontal progress bar */}
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${details.progressBarColor}`}
                          style={{ width: `${Math.min(100, Math.max(5, score))}%` }}
                        />
                      </div>
                    </>
                  ) : (
                    <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100 text-center">
                      <div className="flex items-center justify-center gap-1 text-xs font-semibold text-slate-500">
                        <AlertCircle className="h-3.5 w-3.5 text-slate-400" />
                        <span>Not Evaluated</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">No JD provided</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer Summary */}
              <p className="mt-4 truncate text-[11px] text-slate-500 font-medium" title={item.summary}>
                {item.summary}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
