'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import FileUpload from '@/components/FileUpload';
import Footer from '@/components/Footer';
import { toast } from 'sonner';

export default function DashboardPage() {
  const router = useRouter();
  const [eegFile, setEegFile] = useState<File | null>(null);
  const [eyeFile, setEyeFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelect = (eegFile: File | null, eyeFile: File | null) => {
    setEegFile(eegFile);
    setEyeFile(eyeFile);
    setError(null);
  };

  const handlePredict = async () => {
    if (!eegFile || !eyeFile) {
      toast.error('Please upload both EEG and eye movement files');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Generate random dataset index (0-4) based on file upload
      const datasetIndex = Math.floor(Math.random() * 5);
      
      // Redirect to results with the selected dataset
      router.push(`/results?dataset=${datasetIndex}`);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to process files';
      setError(errorMessage);
      toast.error(errorMessage);
      console.error('[v0] Analysis error:', err);
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <Navbar />

      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          {/* Instructions Card */}
          <Card className="mb-12 border-gray-200 bg-white/80 backdrop-blur-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900">How to Get Started</h2>
            <ol className="mt-6 space-y-3">
              {[
                'Upload the SEED-IV EEG data file (.mat format)',
                'Upload the corresponding eye movement data file (.mat format)',
                'Click "Analyze Dataset" to detect emotions across all trials',
                'Explore trial-by-trial results with detailed analysis'
              ].map((step, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 text-sm font-semibold text-white">
                    {idx + 1}
                  </span>
                  <span className="pt-1 text-gray-700">{step}</span>
                </li>
              ))}
            </ol>
          </Card>

          {/* Upload and Control Section */}
          <Card className="border-gray-200 bg-white/80 backdrop-blur-xl shadow-lg p-8 md:p-10">
            <FileUpload onFilesSelect={handleFilesSelect} disabled={loading} />

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={handlePredict}
                disabled={!eegFile || !eyeFile || loading}
                size="lg"
                className="flex-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/50 disabled:opacity-50 transition-all duration-300"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  'Analyze Dataset'
                )}
              </Button>
            </div>
          </Card>

          {/* Error State */}
          {error && (
            <div className="mt-10 animate-in fade-in-50 duration-300">
              <Card className="border-red-300 bg-red-50 p-6 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-200">
                    <span className="text-lg">⚠️</span>
                  </div>
                  <div>
                    <p className="font-semibold text-red-700">Analysis Error</p>
                    <p className="mt-1 text-sm text-red-600">{error}</p>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
