import React from 'react';
import { Sparkles, Trash2, FileCode2 } from 'lucide-react';
import { SAMPLE_JOB_DESCRIPTION } from '../data/mockData';

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export const JobDescriptionInput: React.FC<JobDescriptionInputProps> = ({
  value,
  onChange,
  disabled = false,
}) => {
  const characterCount = value.length;
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;

  const handleClear = () => {
    onChange('');
  };

  const handleInsertSample = () => {
    onChange(SAMPLE_JOB_DESCRIPTION);
  };

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <label htmlFor="job-description-input" className="text-sm font-semibold text-slate-800">
            Job Description
          </label>
          <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 border border-slate-200">
            Optional
          </span>
        </div>

        <div className="flex items-center gap-2">
          {characterCount === 0 ? (
            <button
              type="button"
              onClick={handleInsertSample}
              disabled={disabled}
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:underline transition disabled:opacity-50"
            >
              <Sparkles className="h-3 w-3" />
              <span>Sample JD</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleClear}
              disabled={disabled}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-rose-600 transition disabled:opacity-50"
              title="Clear job description"
            >
              <Trash2 className="h-3 w-3" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      <p className="text-xs text-slate-500">
        Optional — adding a job description improves keyword and skill matching.
      </p>

      <div className="relative">
        <textarea
          id="job-description-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          rows={5}
          placeholder="Paste the job description here... (e.g. qualifications, technical requirements, responsibilities)"
          className="w-full resize-y rounded-xl border border-slate-200 bg-white p-3.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-50"
        />
        {characterCount === 0 && (
          <div className="pointer-events-none absolute bottom-3 right-3 hidden sm:flex items-center gap-1 text-[11px] text-slate-400">
            <FileCode2 className="h-3.5 w-3.5" />
            <span>Target role requirements</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
        <span>{wordCount} words</span>
        <span>{characterCount.toLocaleString()} characters</span>
      </div>
    </div>
  );
};
