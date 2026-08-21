import { useState } from 'react';
import { Header } from './components/Header';
import { HowScoringWorksModal } from './components/HowScoringWorksModal';
import { UploadPage } from './pages/UploadPage';
import { ResultsPage } from './pages/ResultsPage';
import { AnalysisProgress } from './components/AnalysisProgress';
import { analyzeResume } from './services/analyzerApi';
import type { AnalysisResult, AnalysisStage } from './types/analysis';
import { SAMPLE_RESUME_TEXT, SAMPLE_JOB_DESCRIPTION } from './data/mockData';

export function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState<string>('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const [analysisState, setAnalysisState] = useState<'idle' | 'analyzing' | 'results'>('idle');
  const [currentStage, setCurrentStage] = useState<AnalysisStage>('idle');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const [isHowScoringWorksOpen, setIsHowScoringWorksOpen] = useState(false);

  const handleUseSampleResume = () => {
    // Generate a simulated realistic PDF File object in memory
    const blob = new Blob([SAMPLE_RESUME_TEXT], { type: 'application/pdf' });
    const sampleFile = new File([blob], 'Resume_Alex_Johnson.pdf', {
      type: 'application/pdf',
      lastModified: Date.now(),
    });
    setSelectedFile(sampleFile);
    setValidationError(null);
    setApiError(null);
    // Also preload sample job description if empty
    if (!jobDescription) {
      setJobDescription(SAMPLE_JOB_DESCRIPTION);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setValidationError('Please select or upload a resume before analyzing.');
      return;
    }

    setValidationError(null);
    setApiError(null);
    setAnalysisState('analyzing');
    setCurrentStage('uploading');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const result = await analyzeResume({
        file: selectedFile,
        jobDescription,
        onStageChange: (stage) => setCurrentStage(stage),
      });

      setAnalysisResult(result);
      setAnalysisState('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      console.error('Analysis error:', err);
      setApiError(err?.message || 'We couldn\'t complete the analysis. Please try again.');
      setAnalysisState('idle');
    }
  };

  const handleAnalyzeAnother = () => {
    setAnalysisState('idle');
    setCurrentStage('idle');
    setAnalysisResult(null);
    setValidationError(null);
    setApiError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenHowItWorks = () => {
    if (analysisState !== 'idle') {
      setAnalysisState('idle');
    }
    setTimeout(() => {
      const el = document.getElementById('how-it-works');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const handleAddJobDescriptionFromResults = () => {
    setAnalysisState('idle');
    setTimeout(() => {
      const el = document.getElementById('job-description-input');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.focus();
      }
    }, 50);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Top Header */}
      <Header
        onOpenHowScoringWorks={() => setIsHowScoringWorksOpen(true)}
        onOpenHowItWorks={handleOpenHowItWorks}
        onReset={handleAnalyzeAnother}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {analysisState === 'idle' && (
          <UploadPage
            selectedFile={selectedFile}
            onFileSelect={setSelectedFile}
            jobDescription={jobDescription}
            onJobDescriptionChange={setJobDescription}
            onAnalyze={handleAnalyze}
            validationError={validationError}
            setValidationError={setValidationError}
            apiError={apiError}
            setApiError={setApiError}
            onUseSampleResume={handleUseSampleResume}
            onOpenHowScoringWorks={() => setIsHowScoringWorksOpen(true)}
          />
        )}

        {analysisState === 'analyzing' && (
          <AnalysisProgress
            currentStage={currentStage}
            fileName={selectedFile?.name || 'Resume Document'}
            hasJobDescription={Boolean(jobDescription && jobDescription.trim().length > 0)}
          />
        )}

        {analysisState === 'results' && analysisResult && (
          <ResultsPage
            result={analysisResult}
            onAnalyzeAnother={handleAnalyzeAnother}
            onOpenHowScoringWorks={() => setIsHowScoringWorksOpen(true)}
            onAddJobDescriptionClick={handleAddJobDescriptionFromResults}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 px-4 text-center text-xs text-slate-500 no-print">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800">ResumeAI</span>
            <span>— ATS & Recruiter Intelligence Platform</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Frontend UI ready for n8n webhook integration. Designed for ATS parseability & recruiter impact.
          </p>
        </div>
      </footer>

      {/* "How Scoring Works" Modal */}
      <HowScoringWorksModal
        isOpen={isHowScoringWorksOpen}
        onClose={() => setIsHowScoringWorksOpen(false)}
      />
    </div>
  );
}

export default App;
