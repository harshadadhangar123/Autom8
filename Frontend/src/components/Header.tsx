import React from 'react';
import { Sparkles, HelpCircle, FileText } from 'lucide-react';
import { isMockMode } from '../services/analyzerApi';

interface HeaderProps {
  onOpenHowScoringWorks: () => void;
  onOpenHowItWorks: () => void;
  onReset?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenHowScoringWorks,
  onOpenHowItWorks,
  onReset,
}) => {
  const mockActive = isMockMode();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-3">
          <button
            onClick={onReset}
            type="button"
            className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 rounded-lg p-1 transition"
            title="ResumeAI Home"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-slate-900 via-slate-800 to-indigo-900 text-white shadow-sm ring-1 ring-slate-900/10">
              <Sparkles className="h-4 w-4 text-indigo-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold tracking-tight text-slate-900 text-lg">
                  Resume<span className="text-indigo-600">AI</span>
                </span>
                <span className="hidden sm:inline-flex items-center rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 border border-slate-200">
                  ATS Diagnostic
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Navigation & Informational Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={onOpenHowItWorks}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <FileText className="h-3.5 w-3.5 text-slate-400" />
            <span>How it works</span>
          </button>

          <button
            type="button"
            onClick={onOpenHowScoringWorks}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <HelpCircle className="h-3.5 w-3.5 text-slate-400" />
            <span>How scoring works</span>
          </button>

          {mockActive && (
            <div className="hidden lg:flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 border border-indigo-200/80" title="VITE_USE_MOCK_API is active">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
              <span>Demo Mode</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
