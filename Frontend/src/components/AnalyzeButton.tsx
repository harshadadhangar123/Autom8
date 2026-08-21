import React from 'react';
import { ArrowRight, Loader2, Sparkles } from 'lucide-react';

interface AnalyzeButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export const AnalyzeButton: React.FC<AnalyzeButtonProps> = ({
  onClick,
  disabled = false,
  isLoading = false,
}) => {
  return (
    <div className="w-full">
      <button
        type="button"
        onClick={onClick}
        disabled={disabled || isLoading}
        className={`group relative flex w-full items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md transition-all select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
          disabled || isLoading
            ? 'cursor-not-allowed bg-slate-300 shadow-none text-slate-500'
            : 'bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 hover:from-slate-800 hover:via-indigo-900 hover:to-indigo-800 active:scale-[0.99] shadow-indigo-950/20 hover:shadow-lg'
        }`}
      >
        {isLoading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin text-white" />
            <span>Analyzing Resume...</span>
          </>
        ) : (
          <>
            <Sparkles className={`h-4 w-4 transition-transform ${disabled ? 'text-slate-400' : 'text-indigo-300 group-hover:scale-110'}`} />
            <span>Analyze Resume</span>
            <ArrowRight className={`h-4 w-4 transition-transform ${disabled ? 'text-slate-400' : 'group-hover:translate-x-1'}`} />
          </>
        )}
      </button>
      {disabled && (
        <p className="text-center text-xs text-slate-400 mt-2">
          Select or drop a PDF/DOCX resume above to proceed
        </p>
      )}
    </div>
  );
};
