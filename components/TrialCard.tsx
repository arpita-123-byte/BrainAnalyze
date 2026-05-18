'use client';

import { useRouter } from 'next/navigation';

interface TrialData {
  trialId: number;
  emotion: 'happy' | 'sad' | 'fear' | 'neutral';
  confidence: number;
  windows: number;
}

interface TrialCardProps {
  trial: TrialData;
  datasetIndex: number;
}

const emotionColors: Record<string, { bg: string; text: string; bar: string }> = {
  happy: { bg: 'bg-green-50', text: 'text-green-700', bar: 'bg-green-500' },
  sad: { bg: 'bg-blue-50', text: 'text-blue-700', bar: 'bg-blue-500' },
  fear: { bg: 'bg-red-50', text: 'text-red-700', bar: 'bg-red-500' },
  neutral: { bg: 'bg-slate-50', text: 'text-slate-700', bar: 'bg-slate-500' },
};

export default function TrialCard({ trial, datasetIndex }: TrialCardProps) {
  const router = useRouter();
  const colors = emotionColors[trial.emotion] || emotionColors.neutral;

  const handleClick = () => {
    router.push(`/results/${datasetIndex}/trial/${trial.trialId}`);
  };

  return (
    <div 
      onClick={handleClick}
      className="group relative overflow-hidden rounded-2xl border-2 border-gray-200 bg-white p-6 cursor-pointer transition-all hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/20"
    >
      {/* Hover gradient effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-blue-50 to-cyan-50" />

      <div className="relative space-y-4">
        {/* Trial header */}
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-600">trial {trial.trialId}</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">{trial.confidence}%</p>
          </div>
          <span className={`inline-flex items-center rounded-full ${colors.bg} px-3 py-1 font-semibold ${colors.text} text-sm`}>
            {trial.emotion}
          </span>
        </div>

        {/* Progress bar */}
        <div className="space-y-2">
          <div className="relative h-2 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className={`absolute inset-y-0 left-0 h-full ${colors.bar} rounded-full transition-all`}
              style={{ width: `${trial.confidence}%` }}
            />
          </div>
        </div>

        {/* Window info */}
        <p className="text-xs text-gray-500 font-medium">
          {trial.windows} windows
        </p>
      </div>
    </div>
  );
}
