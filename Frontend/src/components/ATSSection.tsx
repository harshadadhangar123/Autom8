import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertCircle, 
  AlertTriangle, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Layout, 
  Type, 
  Image as ImageIcon, 
  FileCode,
  ArrowRight
} from 'lucide-react';
import type { AtsIssue, Severity } from '../types/analysis';

interface ATSSectionProps {
  score: number;
  issues: AtsIssue[];
}

export const ATSSection: React.FC<ATSSectionProps> = ({ score, issues }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const getCategoryIcon = (category: AtsIssue['category']) => {
    switch (category) {
      case 'layout':
        return Layout;
      case 'typography':
        return Type;
      case 'graphics':
        return ImageIcon;
      default:
        return FileCode;
    }
  };

  const getSeverityBadge = (severity: Severity) => {
    switch (severity) {
      case 'critical':
        return {
          icon: AlertCircle,
          text: 'Critical Issue',
          bg: 'bg-rose-50',
          textColor: 'text-rose-700',
          borderColor: 'border-rose-200',
        };
      case 'warning':
        return {
          icon: AlertTriangle,
          text: 'Warning',
          bg: 'bg-amber-50',
          textColor: 'text-amber-700',
          borderColor: 'border-amber-200',
        };
      default:
        return {
          icon: CheckCircle2,
          text: 'Passed Check',
          bg: 'bg-emerald-50',
          textColor: 'text-emerald-700',
          borderColor: 'border-emerald-200',
        };
    }
  };

  return (
    <div id="ats-formatting-section" className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm">
      {/* Header */}
      <div 
        className="flex items-center justify-between cursor-pointer select-none"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold tracking-tight text-slate-900">
                ATS Formatting & Structure
              </h3>
              <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                {score}/100
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Evaluates parseability, column logic, font safety, and unreadable elements
            </p>
          </div>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition"
          aria-label={isExpanded ? 'Collapse ATS section' : 'Expand ATS section'}
        >
          {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </button>
      </div>

      {isExpanded && (
        <div className="mt-6 space-y-4 pt-4 border-t border-slate-100">
          {issues && issues.length > 0 ? (
            issues.map((issue) => {
              const badge = getSeverityBadge(issue.severity);
              const CatIcon = getCategoryIcon(issue.category);
              const BadgeIcon = badge.icon;

              return (
                <div
                  key={issue.id}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-5 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-600 mt-0.5">
                        <CatIcon className="h-4 w-4" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold text-slate-900 text-sm sm:text-base">
                          {issue.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {issue.explanation}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold border shrink-0 self-start ${badge.bg} ${badge.textColor} ${badge.borderColor}`}
                    >
                      <BadgeIcon className="h-3.5 w-3.5" />
                      {badge.text}
                    </span>
                  </div>

                  {/* Recommendation Box */}
                  {issue.recommendation && (
                    <div className="mt-3 rounded-lg bg-white p-3 border border-slate-200/80 text-xs text-slate-700 flex items-start gap-2">
                      <ArrowRight className="h-3.5 w-3.5 text-indigo-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-slate-900">Recommended Action: </span>
                        <span>{issue.recommendation}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="rounded-xl bg-emerald-50/60 p-5 text-center border border-emerald-200/80">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 mx-auto mb-2" />
              <p className="font-bold text-emerald-900 text-sm">
                No major ATS formatting issues detected.
              </p>
              <p className="text-xs text-emerald-700 mt-1">
                Your resume uses standard fonts, linear flow, and compliant text elements.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
