export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function getScoreDetails(score: number): {
  color: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  progressBarColor: string;
  strokeColor: string;
  label: string;
} {
  if (score >= 90) {
    return {
      color: 'text-emerald-600',
      badgeBg: 'bg-emerald-50',
      badgeText: 'text-emerald-700',
      badgeBorder: 'border-emerald-200',
      progressBarColor: 'bg-emerald-500',
      strokeColor: '#10b981',
      label: 'Excellent',
    };
  }
  if (score >= 75) {
    return {
      color: 'text-teal-600',
      badgeBg: 'bg-teal-50',
      badgeText: 'text-teal-700',
      badgeBorder: 'border-teal-200',
      progressBarColor: 'bg-teal-500',
      strokeColor: '#14b8a6',
      label: 'Strong',
    };
  }
  if (score >= 60) {
    return {
      color: 'text-amber-600',
      badgeBg: 'bg-amber-50',
      badgeText: 'text-amber-700',
      badgeBorder: 'border-amber-200',
      progressBarColor: 'bg-amber-500',
      strokeColor: '#f59e0b',
      label: 'Needs Improvement',
    };
  }
  return {
    color: 'text-rose-600',
    badgeBg: 'bg-rose-50',
    badgeText: 'text-rose-700',
    badgeBorder: 'border-rose-200',
    progressBarColor: 'bg-rose-500',
    strokeColor: '#f43f5e',
    label: 'Critical Optimization Needed',
  };
}

export function getVerdictText(score: number): string {
  if (score >= 90) return 'Excellent ATS readiness';
  if (score >= 75) return 'Strong foundation with room to improve';
  if (score >= 60) return 'Several important improvements recommended';
  return 'Your resume needs significant optimization';
}
