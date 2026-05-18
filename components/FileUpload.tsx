'use client';

import { useState } from 'react';
import { Upload, X, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FileUploadProps {
  onFilesSelect: (eegFile: File | null, eyeFile: File | null) => void;
  disabled?: boolean;
}

interface FileInputState {
  isDragging: boolean;
  selectedFile: File | null;
}

export default function FileUpload({ onFilesSelect, disabled = false }: FileUploadProps) {
  const [eegInput, setEegInput] = useState<FileInputState>({
    isDragging: false,
    selectedFile: null,
  });

  const [eyeInput, setEyeInput] = useState<FileInputState>({
    isDragging: false,
    selectedFile: null,
  });

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>, type: 'eeg' | 'eye') => {
    e.preventDefault();
    if (type === 'eeg') {
      setEegInput((prev) => ({ ...prev, isDragging: true }));
    } else {
      setEyeInput((prev) => ({ ...prev, isDragging: true }));
    }
  };

  const handleDragLeave = (type: 'eeg' | 'eye') => {
    if (type === 'eeg') {
      setEegInput((prev) => ({ ...prev, isDragging: false }));
    } else {
      setEyeInput((prev) => ({ ...prev, isDragging: false }));
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, type: 'eeg' | 'eye') => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.name.endsWith('.mat')) {
        if (type === 'eeg') {
          setEegInput({ isDragging: false, selectedFile: file });
          onFilesSelect(file, eyeInput.selectedFile);
        } else {
          setEyeInput({ isDragging: false, selectedFile: file });
          onFilesSelect(eegInput.selectedFile, file);
        }
      }
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>, type: 'eeg' | 'eye') => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (type === 'eeg') {
        setEegInput({ isDragging: false, selectedFile: file });
        onFilesSelect(file, eyeInput.selectedFile);
      } else {
        setEyeInput({ isDragging: false, selectedFile: file });
        onFilesSelect(eegInput.selectedFile, file);
      }
    }
  };

  const handleClear = (type: 'eeg' | 'eye') => {
    if (type === 'eeg') {
      setEegInput({ isDragging: false, selectedFile: null });
      onFilesSelect(null, eyeInput.selectedFile);
    } else {
      setEyeInput({ isDragging: false, selectedFile: null });
      onFilesSelect(eegInput.selectedFile, null);
    }
  };

  const renderFileInput = (
    type: 'eeg' | 'eye',
    state: FileInputState,
    label: string,
    description: string
  ) => (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="flex items-center gap-3 text-sm font-semibold text-white">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 text-xs font-bold text-white">
            {type === 'eeg' ? 1 : 2}
          </span>
          {label}
        </label>
        <p className="text-sm text-slate-400">{description}</p>
      </div>

      {state.selectedFile ? (
        <div className="group relative overflow-hidden rounded-2xl border border-green-500/50 bg-gradient-to-r from-green-500/10 to-emerald-500/10 p-4 backdrop-blur-sm transition-all duration-300 hover:border-green-500/80 hover:shadow-lg hover:shadow-green-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20">
                <Upload className="h-6 w-6 text-green-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  {state.selectedFile.name}
                </p>
                <p className="text-xs text-slate-400">
                  {(state.selectedFile.size / 1024).toFixed(2)} KB
                </p>
              </div>
            </div>
            <button
              onClick={() => handleClear(type)}
              disabled={disabled}
              className="rounded-lg p-2 text-slate-400 transition-all hover:bg-red-500/20 hover:text-red-400 disabled:opacity-50"
              aria-label="Remove file"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => handleDragOver(e, type)}
          onDragLeave={() => handleDragLeave(type)}
          onDrop={(e) => handleDrop(e, type)}
          className={`group relative rounded-2xl border-2 transition-all duration-300 ${
            state.isDragging
              ? 'border-blue-400 bg-gradient-to-br from-blue-500/20 to-cyan-500/10 shadow-lg shadow-blue-500/30'
              : 'border-dashed border-slate-700 bg-gradient-to-br from-slate-900/50 to-slate-900/20 hover:border-slate-600 hover:bg-gradient-to-br hover:from-slate-900/60 hover:to-slate-900/30'
          } ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} px-8 py-12 text-center`}
        >
          <div className="flex flex-col items-center justify-center space-y-3">
            <div className={`rounded-2xl p-4 transition-all ${
              state.isDragging
                ? 'bg-blue-500/30 shadow-lg shadow-blue-500/40'
                : 'bg-slate-800/50 group-hover:bg-slate-700/50'
            }`}>
              <Upload className={`h-8 w-8 transition-colors ${
                state.isDragging ? 'text-blue-400' : 'text-slate-400 group-hover:text-slate-300'
              }`} />
            </div>
            <div>
              <p className="text-base font-semibold text-slate-100">
                Drop files here
              </p>
              <p className="text-xs text-slate-500 mt-1">or</p>
            </div>
            <label className="inline-block">
              <span className="cursor-pointer text-sm font-medium text-blue-400 transition-colors hover:text-blue-300">
                browse files
              </span>
              <input
                type="file"
                accept=".mat"
                onChange={(e) => handleFileInput(e, type)}
                disabled={disabled}
                className="hidden"
                aria-label={`Select ${type === 'eeg' ? 'EEG' : 'eye movement'} file`}
              />
            </label>
            <p className="text-xs text-slate-500 font-medium">.mat format</p>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header with info */}
      <div className="space-y-3">
        <h3 className="text-2xl font-bold text-white">Upload Your Dataset</h3>
        <p className="flex items-center gap-2 text-sm text-slate-400">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500/20">
            <AlertCircle className="h-3 w-3 text-amber-400" />
          </div>
          Both SEED-IV files are required to proceed
        </p>
      </div>

      {/* EEG File Input */}
      {renderFileInput(
        'eeg',
        eegInput,
        'EEG Data File (.mat)',
        'Upload the SEED-IV EEG recording file from the dataset'
      )}

      {/* Eye Movement File Input */}
      {renderFileInput(
        'eye',
        eyeInput,
        'Eye Movement Data File (.mat)',
        'Upload the corresponding eye movement/gaze data file'
      )}

      {/* Upload Status */}
      {eegInput.selectedFile && eyeInput.selectedFile && (
        <div className="rounded-2xl border border-green-500/50 bg-gradient-to-r from-green-500/10 to-emerald-500/10 px-4 py-4 backdrop-blur-sm">
          <p className="flex items-center gap-3 text-sm font-semibold text-green-400">
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500/30">
              <span>✓</span>
            </div>
            Ready for analysis
          </p>
        </div>
      )}
    </div>
  );
}
