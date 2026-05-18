'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { mockDatasets, DatasetResult } from '@/lib/mockDatasets';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import TrialCard from '@/components/TrialCard';
import { ArrowLeft } from 'lucide-react';

export default function ResultsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const datasetIndex = parseInt(searchParams.get('dataset') || '0');
  const [dataset, setDataset] = useState<DatasetResult | null>(null);

  useEffect(() => {
    if (datasetIndex >= 0 && datasetIndex < mockDatasets.length) {
      setDataset(mockDatasets[datasetIndex]);
    } else {
      setDataset(mockDatasets[0]);
    }
  }, [datasetIndex]);

  if (!dataset) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center">
        <p className="text-gray-600">Loading results...</p>
      </div>
    );
  }

  // Count emotions
  const emotionCounts = {
    happy: dataset.trials.filter(t => t.emotion === 'happy').length,
    sad: dataset.trials.filter(t => t.emotion === 'sad').length,
    fear: dataset.trials.filter(t => t.emotion === 'fear').length,
    neutral: dataset.trials.filter(t => t.emotion === 'neutral').length,
  };

  const emotionStats = [
    { emotion: 'Happy', count: emotionCounts.happy, pill: 'bg-green-50 text-green-700' },
    { emotion: 'Sad', count: emotionCounts.sad, pill: 'bg-blue-50 text-blue-700' },
    { emotion: 'Fear', count: emotionCounts.fear, pill: 'bg-red-50 text-red-700' },
    { emotion: 'Neutral', count: emotionCounts.neutral, pill: 'bg-slate-50 text-slate-700' },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <Navbar />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          {/* Header with back button */}
          <div className="flex items-center justify-between">
            <Button
              onClick={() => router.push('/')}
              variant="ghost"
              className="gap-2 text-gray-700 hover:bg-white/50"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Upload
            </Button>
          </div>

          {/* Metadata Section */}
          <Card className="border-gray-200 bg-white/80 backdrop-blur-xl shadow-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="space-y-2">
                <p className="text-sm text-gray-600 font-semibold">Subject</p>
                <p className="text-3xl font-bold text-gray-900">{dataset.subject}</p>
                <p className="text-sm text-gray-500">session {dataset.session} · trial {dataset.totalTrials}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-600 font-semibold">EEG Channels</p>
                <p className="text-3xl font-bold text-gray-900">{dataset.eegChannels}</p>
                <p className="text-sm text-gray-500">10-20 system</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-600 font-semibold">Eye Features</p>
                <p className="text-3xl font-bold text-gray-900">{dataset.eyeFeatures}</p>
                <p className="text-sm text-gray-500">blink · saccade · fixation</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-600 font-semibold">Freq Bands</p>
                <p className="text-3xl font-bold text-gray-900">{dataset.frequencyBands}</p>
                <p className="text-sm text-gray-500">δ θ α β γ</p>
              </div>
            </div>
          </Card>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-gray-200 bg-white/80 backdrop-blur-xl shadow-lg p-6">
              <p className="text-sm text-gray-600 font-semibold mb-2">Trials</p>
              <p className="text-4xl font-bold text-gray-900">{dataset.totalTrials}</p>
            </Card>
            <Card className="border-gray-200 bg-white/80 backdrop-blur-xl shadow-lg p-6">
              <p className="text-sm text-gray-600 font-semibold mb-2">Most Common</p>
              <p className="text-2xl font-bold text-green-600">{dataset.mostCommonEmotion}</p>
            </Card>
            <Card className="border-gray-200 bg-white/80 backdrop-blur-xl shadow-lg p-6">
              <p className="text-sm text-gray-600 font-semibold mb-2">Avg Confidence</p>
              <p className="text-4xl font-bold text-gray-900">{dataset.avgConfidence.toFixed(1)}%</p>
            </Card>
          </div>

          {/* Emotion Distribution Pills */}
          <div className="space-y-4">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">Emotion Distribution</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {emotionStats.map((stat) => (
                <div key={stat.emotion} className={`${stat.pill} rounded-full px-6 py-2 font-bold text-sm border border-gray-300`}>
                  {stat.emotion} {stat.count}
                </div>
              ))}
            </div>
          </div>

          {/* Trials Grid */}
          <div className="space-y-4">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">Trial Results</h2>
              <p className="text-gray-600">Click any trial to view detailed analysis</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {dataset.trials.map((trial) => (
                <TrialCard 
                  key={trial.trialId} 
                  trial={trial} 
                  datasetIndex={datasetIndex}
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
