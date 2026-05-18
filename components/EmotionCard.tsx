'use client';

import { Card } from '@/components/ui/card';

interface EmotionCardProps {
  emotion: string;
  confidence: number;
}

export default function EmotionCard({ emotion, confidence }: EmotionCardProps) {
  const emotionConfig: Record<
    string,
    { 
      gradient: string
      icon: string
      label: string
      accentColor: string
      lightColor: string
    }
  > = {
    happy: {
      gradient: 'from-green-500/30 to-emerald-500/10',
      accentColor: 'from-green-500 to-emerald-400',
      lightColor: 'text-green-400',
      icon: '😊',
      label: 'Happy',
    },
    sad: {
      gradient: 'from-blue-500/30 to-cyan-500/10',
      accentColor: 'from-blue-500 to-cyan-400',
      lightColor: 'text-blue-400',
      icon: '😢',
      label: 'Sad',
    },
    fear: {
      gradient: 'from-red-500/30 to-orange-500/10',
      accentColor: 'from-red-500 to-orange-400',
      lightColor: 'text-red-400',
      icon: '😨',
      label: 'Fear',
    },
    neutral: {
      gradient: 'from-slate-500/30 to-slate-400/10',
      accentColor: 'from-slate-500 to-slate-400',
      lightColor: 'text-slate-400',
      icon: '😐',
      label: 'Neutral',
    },
    angry: {
      gradient: 'from-red-600/30 to-orange-600/10',
      accentColor: 'from-red-600 to-orange-500',
      lightColor: 'text-red-400',
      icon: '😠',
      label: 'Angry',
    },
    disgust: {
      gradient: 'from-purple-500/30 to-pink-500/10',
      accentColor: 'from-purple-500 to-pink-400',
      lightColor: 'text-purple-400',
      icon: '🤮',
      label: 'Disgust',
    },
  };

  const config = emotionConfig[emotion.toLowerCase()] || emotionConfig.neutral;
  const confidencePercent = Math.round(confidence * 100);

  return (
    <Card className={`relative border-white/10 bg-gradient-to-br ${config.gradient} p-8 backdrop-blur-xl shadow-2xl overflow-hidden`}>
      {/* Decorative gradient orb */}
      <div className={`absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-br ${config.accentColor} opacity-20 blur-3xl`} />
      
      <div className="relative space-y-8">
        {/* Emotion Display */}
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Detected Emotion</p>
          <div className="flex items-center gap-6">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-800 to-slate-700 text-6xl shadow-lg">
              {config.icon}
            </div>
            <div>
              <h3 className={`text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${config.accentColor}`}>
                {config.label}
              </h3>
              <p className="mt-2 text-sm text-slate-400">Neural signal analysis</p>
            </div>
          </div>
        </div>

        {/* Confidence Score */}
        <div className="space-y-4 pt-6 border-t border-white/10">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Confidence Score</p>
            <div className="flex items-baseline gap-1">
              <span className={`text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${config.accentColor}`}>
                {confidencePercent}
              </span>
              <span className="text-slate-400">%</span>
            </div>
          </div>
          <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-800/50">
            <div
              className={`absolute inset-y-0 left-0 h-full bg-gradient-to-r ${config.accentColor} shadow-lg transition-all duration-700 ease-out`}
              style={{ width: `${confidencePercent}%` }}
            />
          </div>
        </div>

        {/* Emotion Scale */}
        <div className="pt-4">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">Emotion Scale</p>
          <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
            {Object.entries(emotionConfig).map(([key, cfg]) => {
              const isActive = emotion.toLowerCase() === key;
              return (
                <button
                  key={key}
                  disabled
                  className={`group relative overflow-hidden rounded-xl px-3 py-2 transition-all duration-300 ${
                    isActive
                      ? `bg-gradient-to-r ${cfg.accentColor} shadow-lg`
                      : 'bg-slate-800/50 hover:bg-slate-700/50'
                  }`}
                >
                  <span className={`text-sm font-medium ${isActive ? 'text-white' : 'text-slate-400'}`}>
                    {cfg.label.slice(0, 3)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </Card>
  );
}
