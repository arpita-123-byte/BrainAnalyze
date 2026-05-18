'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { mockDatasets, generateTrialDetail, TrialDetail } from '@/lib/mockDatasets';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

const emotionEmojis: Record<string, string> = {
  happy: '😊',
  sad: '😢',
  fear: '😨',
  neutral: '😐',
};

const emotionColors: Record<string, { text: string; bg: string; bar: string }> = {
  happy: { text: 'text-green-700', bg: 'bg-green-50', bar: 'bg-green-500' },
  sad: { text: 'text-blue-700', bg: 'bg-blue-50', bar: 'bg-blue-500' },
  fear: { text: 'text-red-700', bg: 'bg-red-50', bar: 'bg-red-500' },
  neutral: { text: 'text-slate-700', bg: 'bg-slate-50', bar: 'bg-slate-500' },
};

export default function TrialDetailPage() {
  const params = useParams();
  const router = useRouter();
  const datasetId = parseInt(params.datasetId as string);
  const trialId = parseInt(params.trialId as string);
  const [detail, setDetail] = useState<TrialDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      if (datasetId >= 0 && datasetId < mockDatasets.length) {
        const trialDetail = generateTrialDetail(datasetId, trialId);
        setDetail(trialDetail);
      }
    } catch (error) {
      console.error('Error loading trial:', error);
    } finally {
      setLoading(false);
    }
  }, [datasetId, trialId]);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-gray-600">Loading trial data...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-gray-600">Trial not found</p>
        </main>
        <Footer />
      </div>
    );
  }

  const colors = emotionColors[detail.emotion] || emotionColors.neutral;
  const emoji = emotionEmojis[detail.emotion] || '😐';

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <Navbar />

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          {/* Back button */}
          <Button
            onClick={() => router.back()}
            variant="ghost"
            className="gap-2 text-gray-700 hover:bg-white/50"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Results
          </Button>

          {/* Metadata Section */}
          <Card className="border-gray-200 bg-white/80 backdrop-blur-xl shadow-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="space-y-1">
                <p className="text-xs text-gray-600 font-semibold uppercase">Subject</p>
                <p className="text-2xl font-bold text-gray-900">{detail.subject}</p>
                <p className="text-xs text-gray-500">session {detail.session} · trial {detail.trialId}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-600 font-semibold uppercase">EEG Channels</p>
                <p className="text-2xl font-bold text-gray-900">62</p>
                <p className="text-xs text-gray-500">10-20 system</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-600 font-semibold uppercase">Eye Features</p>
                <p className="text-2xl font-bold text-gray-900">31</p>
                <p className="text-xs text-gray-500">blink · saccade · fixation</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-gray-600 font-semibold uppercase">Freq Bands</p>
                <p className="text-2xl font-bold text-gray-900">5</p>
                <p className="text-xs text-gray-500">δ θ α β γ</p>
              </div>
            </div>
          </Card>

          {/* Main Result Card */}
          <Card className={`border-2 border-gray-200 ${colors.bg} bg-white/80 backdrop-blur-xl shadow-lg p-8`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              {/* Emotion Icon */}
              <div className="flex justify-center md:justify-start">
                <div className="flex h-32 w-32 items-center justify-center rounded-3xl bg-white border-4 border-gray-200 text-6xl shadow-lg">
                  {emoji}
                </div>
              </div>

              {/* Emotion Info */}
              <div className="space-y-4">
                <p className="text-sm text-gray-600 font-semibold uppercase">Predicted Emotion</p>
                <h1 className={`text-5xl font-bold capitalize ${colors.text}`}>{detail.emotion}</h1>
                <div className="inline-block bg-green-100 text-green-700 rounded-full px-4 py-2 font-bold">
                  confidence {detail.confidence}%
                </div>
              </div>

              {/* Emotion Distribution */}
              <div className="space-y-3">
                <p className="text-sm text-gray-600 font-semibold uppercase">Emotion Distribution</p>
                <div className="space-y-2">
                  {Object.entries(detail.emotionDistribution).map(([emotion, count]) => {
                    const percent = (count / 24) * 100;
                    return (
                      <div key={emotion} className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gray-700 capitalize w-20">{emotion}</span>
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${emotionColors[emotion as keyof typeof emotionColors]?.bar || 'bg-gray-400'}`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <span className="text-sm font-bold text-gray-900 w-12 text-right">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Card>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* EEG Band Power Section */}
            <Card className="border-gray-200 bg-white/80 backdrop-blur-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">EEG Band Power (DE)</h2>
              <div className="space-y-4">
                {Object.entries(detail.eegBandPower).map(([band, data]) => (
                  <div key={band} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="font-semibold text-gray-700">{data.label}</label>
                      <span className="text-lg font-bold text-gray-900">{data.value.toFixed(2)}</span>
                    </div>
                    <div className="relative h-3 w-full overflow-hidden rounded-full bg-gray-200">
                      <div
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all"
                        style={{ width: `${data.value * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Eye Signal Features Section */}
            <Card className="border-gray-200 bg-white/80 backdrop-blur-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Eye Signal Features</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                  <p className="text-sm text-gray-600 font-semibold">Blink Rate</p>
                  <p className="text-xl font-bold text-gray-900">{detail.eyeSignalFeatures.blinkRate}</p>
                </div>
                <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                  <p className="text-sm text-gray-600 font-semibold">Mean Fixation Duration</p>
                  <p className="text-xl font-bold text-gray-900">{detail.eyeSignalFeatures.meanFixationDuration}</p>
                </div>
                <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                  <p className="text-sm text-gray-600 font-semibold">Saccade Amplitude</p>
                  <p className="text-xl font-bold text-gray-900">{detail.eyeSignalFeatures.saccadeAmplitude}</p>
                </div>
                <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                  <p className="text-sm text-gray-600 font-semibold">Pupil Diameter</p>
                  <p className="text-xl font-bold text-gray-900">{detail.eyeSignalFeatures.pupilDiameter}</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600 font-semibold">Eye Openness</p>
                  <p className="text-xl font-bold text-gray-900">{detail.eyeSignalFeatures.eyeOpenness}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Top Contributing Channels */}
          <Card className="border-gray-200 bg-white/80 backdrop-blur-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Contributing Channels (Frontal Asymmetry)</h2>
            <div className="flex flex-wrap gap-3">
              {detail.topContributingChannels.map((ch, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 px-4 py-2 font-semibold text-gray-700"
                >
                  {ch.channel}·{ch.band}·{ch.value.toFixed(2)}
                </span>
              ))}
            </div>
          </Card>

          {/* Model Metadata */}
          <Card className="border-gray-200 bg-white/80 backdrop-blur-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Model Metadata</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-sm text-gray-600 font-semibold">Feature Type</p>
                <p className="text-lg font-bold text-gray-900 mt-1">DE + PSD</p>
                <p className="text-xs text-gray-500 mt-1">smoothing</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-semibold">Fusion</p>
                <p className="text-lg font-bold text-gray-900 mt-1">LDS</p>
                <p className="text-xs text-gray-500 mt-1">EEG + eye</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-semibold">Trial Duration</p>
                <p className="text-lg font-bold text-gray-900 mt-1">38 s</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-semibold">Analysis Model</p>
                <p className="text-lg font-bold text-gray-900 mt-1">fusion.h5</p>
              </div>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
