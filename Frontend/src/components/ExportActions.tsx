import React, { useState } from 'react';
import { Copy, Check, Printer, RotateCcw } from 'lucide-react';
import type { AnalysisResult } from '../types/analysis';
import { generateMarkdownReport, copyToClipboard, triggerPrintReport } from '../utils/exportReport';

interface ExportActionsProps {
  result: AnalysisResult;
  onAnalyzeAnother: () => void;
}

export const ExportActions: React.FC<ExportActionsProps> = ({
  result,
  onAnalyzeAnother,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const md = generateMarkdownReport(result);
    const success = await copyToClipboard(md);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handlePrint = () => {
    triggerPrintReport();
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm no-print">
      <div>
        <h4 className="font-bold text-slate-900 text-sm sm:text-base">
          Ready to apply or iterate?
        </h4>
        <p className="text-xs text-slate-500">
          Save your diagnostic summary or benchmark a revised resume version
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
        {/* Copy Analysis */}
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition border shadow-2xs flex-1 sm:flex-initial ${
            copied
              ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
          }`}
          title="Copy full markdown report to clipboard"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" />
              <span>Copied to Clipboard!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-slate-500" />
              <span>Copy Analysis</span>
            </>
          )}
        </button>

        {/* Export / Print PDF */}
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 shadow-2xs transition flex-1 sm:flex-initial"
          title="Print or Save Report as PDF"
        >
          <Printer className="h-4 w-4 text-slate-500" />
          <span>Export PDF</span>
        </button>

        {/* Analyze Another Resume */}
        <button
          type="button"
          onClick={onAnalyzeAnother}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-indigo-600 transition w-full sm:w-auto"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Analyze Another Resume</span>
        </button>
      </div>
    </div>
  );
};
