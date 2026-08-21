import React, { useEffect } from 'react';
import { X, CheckCircle2, ShieldCheck, Target, Award, Layers } from 'lucide-react';

interface HowScoringWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowScoringWorksModal: React.FC<HowScoringWorksModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const categories = [
    {
      title: 'ATS Formatting (25%)',
      icon: ShieldCheck,
      iconColor: 'text-indigo-600 bg-indigo-50 border-indigo-200',
      description: 'Measures how easily Applicant Tracking Systems (e.g. Workday, Taleo, Greenhouse) can extract your resume text without parsing errors.',
      checks: [
        'Checks for complex multi-column layouts and text boxes that get scrambled',
        'Validates standard system fonts and clean typography hierarchy',
        'Identifies problematic nested tables, icons, and non-selectable graphics',
      ],
    },
    {
      title: 'Keyword & Skill Match (30%)',
      icon: Target,
      iconColor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
      description: 'Measures how closely your listed technologies, tools, and domain keywords align with the target job posting.',
      checks: [
        'Extracts hard technical skills, tools, frameworks, and methodologies',
        'Highlights high-frequency missing keywords from the job description',
        'Calculates exact keyword overlap ratio to help bypass automated filters',
      ],
    },
    {
      title: 'Bullet Quality & Impact (30%)',
      icon: Award,
      iconColor: 'text-amber-600 bg-amber-50 border-amber-200',
      description: 'Analyzes your experience bullet points for executive recruiter standards, action verbs, and quantifiable business outcomes (STAR method).',
      checks: [
        'Flags weak, passive verbs (e.g., "Responsible for", "Helped with")',
        'Detects absence of metrics (% improved, scale, latency, revenue, team size)',
        'Provides instant before-and-after rewrite suggestions for weak bullets',
      ],
    },
    {
      title: 'Section Completeness (15%)',
      icon: Layers,
      iconColor: 'text-teal-600 bg-teal-50 border-teal-200',
      description: 'Verifies the presence and clarity of standard foundational resume sections expected by recruiters.',
      checks: [
        'Detects Contact Info, Summary, Experience, Education, and Skills',
        'Checks for missing optional boosters like Certifications & Project links',
        'Ensures headers follow recognizable ATS naming conventions',
      ],
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 shadow-2xl ring-1 ring-slate-900/10 transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 id="modal-title" className="text-xl font-bold tracking-tight text-slate-900">
              How Scoring Works
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Transparent, objective criteria modeled after modern ATS parsers & hiring managers
            </p>
          </div>
          <button
            onClick={onClose}
            type="button"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Categories Grid */}
        <div className="mt-6 space-y-4">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <div
                key={index}
                className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5 transition hover:border-slate-300 hover:bg-slate-50"
              >
                <div className="flex items-start gap-3.5">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${cat.iconColor}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-2 flex-1">
                    <h3 className="font-semibold text-slate-900 text-sm sm:text-base">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {cat.description}
                    </p>
                    <ul className="mt-2 space-y-1.5 pt-1">
                      {cat.checks.map((chk, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{chk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Score Tiers Guide */}
        <div className="mt-6 rounded-xl bg-slate-900 p-4 text-white">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Overall Score Scale
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="rounded-lg bg-slate-800/80 p-2 border border-slate-700">
              <span className="font-bold text-emerald-400">90 – 100</span>
              <p className="text-slate-300 text-[11px] mt-0.5">Top 5% ATS Ready</p>
            </div>
            <div className="rounded-lg bg-slate-800/80 p-2 border border-slate-700">
              <span className="font-bold text-teal-400">75 – 89</span>
              <p className="text-slate-300 text-[11px] mt-0.5">Strong Foundation</p>
            </div>
            <div className="rounded-lg bg-slate-800/80 p-2 border border-slate-700">
              <span className="font-bold text-amber-400">60 – 74</span>
              <p className="text-slate-300 text-[11px] mt-0.5">Needs Fixes</p>
            </div>
            <div className="rounded-lg bg-slate-800/80 p-2 border border-slate-700">
              <span className="font-bold text-rose-400">&lt; 60</span>
              <p className="text-slate-300 text-[11px] mt-0.5">High Risk of Drop</p>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-slate-800 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            Got it, close
          </button>
        </div>
      </div>
    </div>
  );
};
