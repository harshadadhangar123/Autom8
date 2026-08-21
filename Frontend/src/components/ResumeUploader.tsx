import React, { useState, useRef } from 'react';
import type { DragEvent, ChangeEvent } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, X, Shield, Sparkles } from 'lucide-react';
import { formatFileSize } from '../utils/formatters';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
];
const ALLOWED_EXTENSIONS = ['.pdf', '.docx', '.doc'];

interface ResumeUploaderProps {
  selectedFile: File | null;
  onFileSelect: (file: File | null) => void;
  validationError: string | null;
  setValidationError: (err: string | null) => void;
  onUseSampleResume?: () => void;
}

export const ResumeUploader: React.FC<ResumeUploaderProps> = ({
  selectedFile,
  onFileSelect,
  validationError,
  setValidationError,
  onUseSampleResume,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateAndSetFile = (file: File) => {
    setValidationError(null);

    // 1. Check extension & mime type
    const fileNameLower = file.name.toLowerCase();
    const hasValidExtension = ALLOWED_EXTENSIONS.some((ext) => fileNameLower.endsWith(ext));
    const hasValidMime = ALLOWED_MIME_TYPES.includes(file.type) || file.type === '';

    if (!hasValidExtension && !hasValidMime) {
      setValidationError('Unsupported file format. Please upload a PDF or DOCX resume.');
      onFileSelect(null);
      return;
    }

    // 2. Check file size
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setValidationError('Your resume is larger than 5 MB. Please upload a smaller file.');
      onFileSelect(null);
      return;
    }

    // 3. Check for empty file
    if (file.size === 0) {
      setValidationError('The selected file appears to be empty. Please select a valid resume.');
      onFileSelect(null);
      return;
    }

    onFileSelect(file);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileSelect(null);
    setValidationError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleCardClick = () => {
    if (!selectedFile && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const isPdf = selectedFile?.name.toLowerCase().endsWith('.pdf');
  const fileExt = selectedFile?.name.split('.').pop()?.toUpperCase() || (isPdf ? 'PDF' : 'DOCX');

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
          <span>Upload Resume</span>
          <span className="text-rose-500 font-bold">*</span>
        </label>
        {onUseSampleResume && !selectedFile && (
          <button
            type="button"
            onClick={onUseSampleResume}
            className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:underline transition focus:outline-none"
          >
            <Sparkles className="h-3 w-3" />
            <span>Load sample resume</span>
          </button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,.doc,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword"
        onChange={handleFileInputChange}
        className="hidden"
        id="resume-file-input"
        aria-label="Upload resume file in PDF or DOCX format"
      />

      {!selectedFile ? (
        /* Empty / Dropzone State */
        <div
          onClick={handleCardClick}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          tabIndex={0}
          role="button"
          aria-label="Drag and drop your resume here, or browse files"
          className={`group relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 sm:p-10 text-center transition-all cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
            isDragOver
              ? 'border-indigo-500 bg-indigo-50/70 scale-[1.008] shadow-md'
              : validationError
              ? 'border-rose-300 bg-rose-50/30 hover:border-rose-400'
              : 'border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50/60 shadow-sm'
          }`}
        >
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-2xl border transition ${
              isDragOver
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg scale-110'
                : 'bg-slate-100 text-slate-600 border-slate-200 group-hover:bg-indigo-50 group-hover:text-indigo-600 group-hover:border-indigo-200'
            }`}
          >
            <UploadCloud className="h-7 w-7 transition-transform group-hover:-translate-y-0.5" />
          </div>

          <div className="mt-4 space-y-1">
            <p className="text-base font-bold text-slate-800 tracking-tight">
              {isDragOver ? 'Release to upload your resume' : 'Drop your resume here'}
            </p>
            <p className="text-xs text-slate-500">
              PDF or DOCX • Maximum 5 MB
            </p>
          </div>

          <div className="mt-5">
            <span className="inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition group-hover:bg-indigo-600">
              Browse files
            </span>
          </div>
        </div>
      ) : (
        /* Selected File Card State */
        <div className="relative flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm transition hover:border-slate-300">
          <div className="flex items-center gap-3.5 min-w-0 pr-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200/80 font-bold text-xs">
              <div className="flex flex-col items-center">
                <FileText className="h-5 w-5" />
                <span className="text-[10px] tracking-wider uppercase font-mono mt-0.5">{fileExt}</span>
              </div>
            </div>
            <div className="min-w-0">
              <p className="truncate font-semibold text-slate-900 text-sm sm:text-base" title={selectedFile.name}>
                {selectedFile.name}
              </p>
              <div className="flex items-center gap-2 mt-1 flex-wrap text-xs">
                <span className="font-mono text-slate-500">{formatFileSize(selectedFile.size)}</span>
                <span className="text-slate-300">•</span>
                <span className="inline-flex items-center gap-1 text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/80">
                  <CheckCircle2 className="h-3 w-3" />
                  Ready to analyze
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleRemove}
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              title="Remove selected file"
              aria-label="Remove selected resume"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* Inline Validation Error */}
      {validationError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50/80 p-3 text-xs text-rose-800 transition animate-in fade-in"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />
          <p className="font-medium">{validationError}</p>
        </div>
      )}

      {/* Privacy Notice */}
      <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
        <Shield className="h-3.5 w-3.5 text-slate-400 shrink-0" />
        <span>Your resume is processed for analysis and is not intended for long-term storage.</span>
      </div>
    </div>
  );
};
