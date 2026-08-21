import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ShieldCheck, TrendingUp, HelpCircle } from 'lucide-react';
import { getScoreDetails } from '../utils/formatters';

interface ScoreCardProps {
  score: number;
  verdict: string;
  summary: string;
  onOpenHowScoringWorks: () => void;
}

export const ScoreCard: React.FC<ScoreCardProps> = ({
  score,
  verdict,
  summary,
  onOpenHowScoringWorks,
}) => {
  const details = getScoreDetails(score);

  useEffect(() => {
    if (score >= 80) {
      try {
        confetti({
          particleCount: 35,
          spread: 60,
          origin: { y: 0.3 },
          colors: ['#10b981', '#6366f1', '#3b82f6'],
          disableForReducedMotion: true,
        });
      } catch {
        // Safe fallback if canvas is restricted
      }
    }
  }, [score]);

  // Circular gauge calculations
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm transition-all">
      {/* Decorative subtle background gradient */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-slate-100/60 blur-3xl" />

      <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Overall Score Circle Gauge */}
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
            <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 160 160">
              {/* Background Track */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                className="stroke-slate-100"
                strokeWidth="12"
                fill="transparent"
              />
              {/* Animated Progress Arc */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke={details.strokeColor}
                strokeWidth="12"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
            </svg>

            {/* Center Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold tracking-tight text-slate-900 font-mono">
                {score}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                out of 100
              </span>
            </div>
          </div>

          {/* Score Header & Verdict */}
          <div className="space-y-2 max-w-md">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Overall Resume Score
              </span>
              <button
                type="button"
                onClick={onOpenHowScoringWorks}
                className="text-slate-400 hover:text-slate-600 transition focus:outline-none"
                title="How scoring works"
              >
                <HelpCircle className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-2.5 flex-wrap">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                {verdict}
              </h2>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border ${details.badgeBg} ${details.badgeText} ${details.badgeBorder}`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{details.label}</span>
              </span>
              <span className="text-xs text-slate-400 font-medium">
                Tested against top ATS benchmarks
              </span>
            </div>
          </div>
        </div>

        {/* Right: Executive Diagnostic Summary Box */}
        <div className="w-full md:max-w-md rounded-xl border border-slate-100 bg-slate-50/80 p-4 sm:p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 uppercase tracking-wider">
            <TrendingUp className="h-3.5 w-3.5 text-indigo-600" />
            <span>Executive Diagnostic</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {summary}
          </p>
        </div>
      </div>
    </div>
  );
};
