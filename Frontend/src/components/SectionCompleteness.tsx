import React, { useState } from 'react';
import { 
  Layers, 
  CheckCircle2, 
  AlertCircle, 
  ChevronDown, 
  ChevronUp
} from 'lucide-react';
import type { SectionDetail } from '../types/analysis';

interface SectionCompletenessProps {
  score: number;
  present: string[];
  missing: string[];
  details?: SectionDetail[];
}

export const SectionCompleteness: React.FC<SectionCompletenessProps> = ({
  score,
  present,
  missing,
  details = [],
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  // Default section knowledge base if details are minimal
  const defaultExplanations: Record<string, string> = {
    'Contact Information': 'Essential for recruiters to reach you via email, phone, location, and verified portfolio links.',
    'Professional Summary': 'Provides a 2-3 sentence executive hook that immediately frames your years of experience and domain focus.',
    'Work Experience': 'The core chronological record used by ATS parsers to verify employment history and calculate total years of experience.',
    'Education': 'Mandated by ATS filters for roles requiring specific degree levels (e.g., B.S. in CS or related field).',
    'Technical Skills': 'Allows ATS parsers to extract skills into discrete taxonomy buckets for keyword indexing.',
    'Certifications': 'Demonstrates verified credentials (AWS, GCP, PMP, Security+) and distinguishes senior candidates.',
    'Projects & Links': 'Provides tangible proof of code quality, open-source contributions, and live system architectures.',
  };

  return (
    <div id="section-completeness-section" className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
      {/* Header */}
      <div 
        className="flex items-center justify-between cursor-pointer select-none"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-700 border border-teal-200">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold tracking-tight text-slate-900">
                Section Completeness
              </h3>
              <span className="font-mono text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                {score}/100
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Verifies presence of standard resume sections expected by ATS algorithms
            </p>
          </div>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
          aria-label={isExpanded ? 'Collapse section completeness' : 'Expand section completeness'}
        >
          {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </button>
      </div>

      {isExpanded && (
        <div className="mt-6 pt-4 border-t border-slate-100 space-y-6">
          {/* Missing Sections Alert (if any) */}
          {missing.length > 0 ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
                <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
                <span>Missing Recommended Sections ({missing.length})</span>
              </div>
              <div className="space-y-2">
                {missing.map((sec, i) => (
                  <div key={i} className="rounded-lg bg-white p-3 border border-amber-200/80 text-xs">
                    <span className="font-bold text-slate-900">{sec}</span>
                    <p className="text-slate-600 text-[11px] mt-0.5">
                      <strong>Why it matters:</strong> {defaultExplanations[sec] || 'Helps provide a complete profile for candidate screening.'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-emerald-50/60 p-4 border border-emerald-200/80 text-center">
              <p className="text-xs font-bold text-emerald-900">
                ✓ All standard resume sections detected.
              </p>
            </div>
          )}

          {/* Detected Sections Grid */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Detected Sections ({present.length})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {present.map((sec, i) => {
                const detail = details.find((d) => d.name === sec);
                return (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/50 p-3 text-xs transition hover:bg-slate-50"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900">{sec}</span>
                      {detail?.notes && (
                        <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1" title={detail.notes}>
                          {detail.notes}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
