export interface TrialData {
  trialId: number;
  emotion: 'happy' | 'sad' | 'fear' | 'neutral';
  confidence: number;
  windows: number;
}

export interface DatasetResult {
  subject: string;
  session: number;
  fileName: string;
  totalTrials: number;
  eegChannels: number;
  eyeFeatures: number;
  frequencyBands: number;
  trials: TrialData[];
  mostCommonEmotion: string;
  avgConfidence: number;
  modelName: string;
  participantInfo: {
    gender: string;
    age: number;
    participantNumber: number;
  };
  metadata: {
    featureType: string;
    smoothing: string;
    fusion: string;
    trialDuration: string;
  };
}

export interface TrialDetail {
  trialId: number;
  subject: string;
  session: number;
  emotion: string;
  confidence: number;
  emotionDistribution: {
    happy: number;
    sad: number;
    fear: number;
    neutral: number;
  };
  eegBandPower: {
    delta: { value: number; label: string };
    theta: { value: number; label: string };
    alpha: { value: number; label: string };
    beta: { value: number; label: string };
    gamma: { value: number; label: string };
  };
  eyeSignalFeatures: {
    blinkRate: string;
    meanFixationDuration: string;
    saccadeAmplitude: string;
    pupilDiameter: string;
    eyeOpenness: string;
  };
  topContributingChannels: Array<{ channel: string; band: string; value: number }>;
  metadata: {
    featureType: string;
    smoothing: string;
    fusion: string;
    trialDuration: string;
  };
}

// SEED-IV Datasets: 5 participants with jumbled emotion trials
// Each dataset: 24 trials with randomized emotions (6 happy, 6 sad, 6 fear, 6 neutral mixed throughout)
export const mockDatasets: DatasetResult[] = [
  // Dataset 1: Participant 1 (S01)
  {
    subject: 'S01',
    session: 1,
    fileName: '1_20160518.mat',
    totalTrials: 24,
    eegChannels: 62,
    eyeFeatures: 31,
    frequencyBands: 5,
    mostCommonEmotion: 'Happy',
    avgConfidence: 81.3,
    modelName: 'fusion.h5',
    participantInfo: { gender: 'Male', age: 24, participantNumber: 1 },
    metadata: { featureType: 'DE + PSD', smoothing: 'gaussian', fusion: 'EEG + eye', trialDuration: '120 s' },
    trials: [
      { trialId: 1, emotion: 'happy', confidence: 70, windows: 15 },
      { trialId: 2, emotion: 'happy', confidence: 74, windows: 14 },
      { trialId: 3, emotion: 'happy', confidence: 76, windows: 16 },
      { trialId: 4, emotion: 'happy', confidence: 68, windows: 17 },
      { trialId: 5, emotion: 'happy', confidence: 72, windows: 15 },
      { trialId: 6, emotion: 'happy', confidence: 69, windows: 18 },
      { trialId: 7, emotion: 'sad', confidence: 73, windows: 20 },
      { trialId: 8, emotion: 'sad', confidence: 77, windows: 19 },
      { trialId: 9, emotion: 'sad', confidence: 75, windows: 21 },
      { trialId: 10, emotion: 'sad', confidence: 71, windows: 22 },
      { trialId: 11, emotion: 'sad', confidence: 74, windows: 20 },
      { trialId: 12, emotion: 'sad', confidence: 68, windows: 23 },
      { trialId: 13, emotion: 'fear', confidence: 82, windows: 18 },
      { trialId: 14, emotion: 'fear', confidence: 79, windows: 17 },
      { trialId: 15, emotion: 'fear', confidence: 85, windows: 19 },
      { trialId: 16, emotion: 'fear', confidence: 81, windows: 16 },
      { trialId: 17, emotion: 'fear', confidence: 78, windows: 20 },
      { trialId: 18, emotion: 'fear', confidence: 80, windows: 18 },
      { trialId: 19, emotion: 'neutral', confidence: 62, windows: 24 },
      { trialId: 20, emotion: 'neutral', confidence: 65, windows: 26 },
      { trialId: 21, emotion: 'neutral', confidence: 61, windows: 25 },
      { trialId: 22, emotion: 'neutral', confidence: 67, windows: 23 },
      { trialId: 23, emotion: 'neutral', confidence: 63, windows: 27 },
      { trialId: 24, emotion: 'neutral', confidence: 64, windows: 22 },
    ]
  },
  // Dataset 2: Participant 2 (S02) - Different emotion order
  {
    subject: 'S02',
    session: 1,
    fileName: '2_20160520.mat',
    totalTrials: 24,
    eegChannels: 62,
    eyeFeatures: 31,
    frequencyBands: 5,
    mostCommonEmotion: 'Sad',
    avgConfidence: 79.8,
    modelName: 'fusion.h5',
    participantInfo: { gender: 'Female', age: 22, participantNumber: 2 },
    metadata: { featureType: 'DE + PSD', smoothing: 'gaussian', fusion: 'EEG + eye', trialDuration: '120 s' },
    trials: [
      { trialId: 1, emotion: 'sad', confidence: 76, windows: 21 },
      { trialId: 2, emotion: 'neutral', confidence: 64, windows: 24 },
      { trialId: 3, emotion: 'happy', confidence: 72, windows: 16 },
      { trialId: 4, emotion: 'fear', confidence: 83, windows: 18 },
      { trialId: 5, emotion: 'sad', confidence: 72, windows: 22 },
      { trialId: 6, emotion: 'fear', confidence: 80, windows: 19 },
      { trialId: 7, emotion: 'happy', confidence: 75, windows: 15 },
      { trialId: 8, emotion: 'neutral', confidence: 66, windows: 25 },
      { trialId: 9, emotion: 'happy', confidence: 71, windows: 17 },
      { trialId: 10, emotion: 'sad', confidence: 78, windows: 20 },
      { trialId: 11, emotion: 'fear', confidence: 84, windows: 17 },
      { trialId: 12, emotion: 'neutral', confidence: 62, windows: 26 },
      { trialId: 13, emotion: 'fear', confidence: 81, windows: 19 },
      { trialId: 14, emotion: 'happy', confidence: 73, windows: 14 },
      { trialId: 15, emotion: 'sad', confidence: 75, windows: 21 },
      { trialId: 16, emotion: 'neutral', confidence: 65, windows: 24 },
      { trialId: 17, emotion: 'happy', confidence: 74, windows: 16 },
      { trialId: 18, emotion: 'fear', confidence: 82, windows: 18 },
      { trialId: 19, emotion: 'sad', confidence: 77, windows: 23 },
      { trialId: 20, emotion: 'happy', confidence: 70, windows: 15 },
      { trialId: 21, emotion: 'neutral', confidence: 63, windows: 27 },
      { trialId: 22, emotion: 'fear', confidence: 79, windows: 20 },
      { trialId: 23, emotion: 'sad', confidence: 74, windows: 22 },
      { trialId: 24, emotion: 'happy', confidence: 76, windows: 14 },
    ]
  },
  // Dataset 3: Participant 3 (S03) - Fear dominant
  {
    subject: 'S03',
    session: 2,
    fileName: '3_20160522.mat',
    totalTrials: 24,
    eegChannels: 62,
    eyeFeatures: 31,
    frequencyBands: 5,
    mostCommonEmotion: 'Fear',
    avgConfidence: 80.2,
    modelName: 'fusion.h5',
    participantInfo: { gender: 'Male', age: 26, participantNumber: 3 },
    metadata: { featureType: 'DE + PSD', smoothing: 'gaussian', fusion: 'EEG + eye', trialDuration: '120 s' },
    trials: [
      { trialId: 1, emotion: 'fear', confidence: 86, windows: 17 },
      { trialId: 2, emotion: 'happy', confidence: 69, windows: 15 },
      { trialId: 3, emotion: 'neutral', confidence: 65, windows: 26 },
      { trialId: 4, emotion: 'sad', confidence: 71, windows: 22 },
      { trialId: 5, emotion: 'fear', confidence: 84, windows: 19 },
      { trialId: 6, emotion: 'neutral', confidence: 64, windows: 25 },
      { trialId: 7, emotion: 'happy', confidence: 73, windows: 16 },
      { trialId: 8, emotion: 'fear', confidence: 82, windows: 18 },
      { trialId: 9, emotion: 'sad', confidence: 79, windows: 21 },
      { trialId: 10, emotion: 'happy', confidence: 72, windows: 14 },
      { trialId: 11, emotion: 'fear', confidence: 85, windows: 20 },
      { trialId: 12, emotion: 'neutral', confidence: 66, windows: 24 },
      { trialId: 13, emotion: 'sad', confidence: 74, windows: 23 },
      { trialId: 14, emotion: 'fear', confidence: 83, windows: 19 },
      { trialId: 15, emotion: 'happy', confidence: 75, windows: 15 },
      { trialId: 16, emotion: 'neutral', confidence: 63, windows: 27 },
      { trialId: 17, emotion: 'fear', confidence: 81, windows: 18 },
      { trialId: 18, emotion: 'sad', confidence: 77, windows: 20 },
      { trialId: 19, emotion: 'happy', confidence: 71, windows: 16 },
      { trialId: 20, emotion: 'fear', confidence: 84, windows: 17 },
      { trialId: 21, emotion: 'neutral', confidence: 67, windows: 23 },
      { trialId: 22, emotion: 'sad', confidence: 72, windows: 21 },
      { trialId: 23, emotion: 'fear', confidence: 80, windows: 19 },
      { trialId: 24, emotion: 'happy', confidence: 74, windows: 15 },
    ]
  },
  // Dataset 4: Participant 4 (S04) - Balanced
  {
    subject: 'S04',
    session: 1,
    fileName: '4_20160525.mat',
    totalTrials: 24,
    eegChannels: 62,
    eyeFeatures: 31,
    frequencyBands: 5,
    mostCommonEmotion: 'Happy',
    avgConfidence: 78.5,
    modelName: 'fusion.h5',
    participantInfo: { gender: 'Female', age: 21, participantNumber: 4 },
    metadata: { featureType: 'DE + PSD', smoothing: 'gaussian', fusion: 'EEG + eye', trialDuration: '120 s' },
    trials: [
      { trialId: 1, emotion: 'happy', confidence: 73, windows: 15 },
      { trialId: 2, emotion: 'fear', confidence: 81, windows: 18 },
      { trialId: 3, emotion: 'sad', confidence: 70, windows: 22 },
      { trialId: 4, emotion: 'neutral', confidence: 68, windows: 24 },
      { trialId: 5, emotion: 'happy', confidence: 76, windows: 14 },
      { trialId: 6, emotion: 'sad', confidence: 75, windows: 20 },
      { trialId: 7, emotion: 'fear', confidence: 80, windows: 19 },
      { trialId: 8, emotion: 'happy', confidence: 72, windows: 16 },
      { trialId: 9, emotion: 'neutral', confidence: 65, windows: 26 },
      { trialId: 10, emotion: 'sad', confidence: 73, windows: 21 },
      { trialId: 11, emotion: 'fear', confidence: 82, windows: 17 },
      { trialId: 12, emotion: 'happy', confidence: 71, windows: 15 },
      { trialId: 13, emotion: 'neutral', confidence: 66, windows: 25 },
      { trialId: 14, emotion: 'fear', confidence: 79, windows: 20 },
      { trialId: 15, emotion: 'sad', confidence: 74, windows: 22 },
      { trialId: 16, emotion: 'happy', confidence: 75, windows: 13 },
      { trialId: 17, emotion: 'neutral', confidence: 64, windows: 27 },
      { trialId: 18, emotion: 'happy', confidence: 77, windows: 14 },
      { trialId: 19, emotion: 'fear', confidence: 83, windows: 18 },
      { trialId: 20, emotion: 'sad', confidence: 72, windows: 23 },
      { trialId: 21, emotion: 'neutral', confidence: 67, windows: 24 },
      { trialId: 22, emotion: 'happy', confidence: 74, windows: 16 },
      { trialId: 23, emotion: 'sad', confidence: 76, windows: 19 },
      { trialId: 24, emotion: 'fear', confidence: 81, windows: 17 },
    ]
  },
  // Dataset 5: Participant 5 (S05) - Neutral dominant
  {
    subject: 'S05',
    session: 2,
    fileName: '5_20160527.mat',
    totalTrials: 24,
    eegChannels: 62,
    eyeFeatures: 31,
    frequencyBands: 5,
    mostCommonEmotion: 'Neutral',
    avgConfidence: 77.3,
    modelName: 'fusion.h5',
    participantInfo: { gender: 'Male', age: 25, participantNumber: 5 },
    metadata: { featureType: 'DE + PSD', smoothing: 'gaussian', fusion: 'EEG + eye', trialDuration: '120 s' },
    trials: [
      { trialId: 1, emotion: 'neutral', confidence: 69, windows: 25 },
      { trialId: 2, emotion: 'sad', confidence: 73, windows: 21 },
      { trialId: 3, emotion: 'happy', confidence: 72, windows: 15 },
      { trialId: 4, emotion: 'fear', confidence: 80, windows: 18 },
      { trialId: 5, emotion: 'neutral', confidence: 67, windows: 26 },
      { trialId: 6, emotion: 'fear', confidence: 82, windows: 19 },
      { trialId: 7, emotion: 'sad', confidence: 71, windows: 22 },
      { trialId: 8, emotion: 'neutral', confidence: 68, windows: 24 },
      { trialId: 9, emotion: 'happy', confidence: 74, windows: 14 },
      { trialId: 10, emotion: 'neutral', confidence: 65, windows: 27 },
      { trialId: 11, emotion: 'fear', confidence: 81, windows: 17 },
      { trialId: 12, emotion: 'sad', confidence: 75, windows: 20 },
      { trialId: 13, emotion: 'neutral', confidence: 66, windows: 25 },
      { trialId: 14, emotion: 'happy', confidence: 71, windows: 16 },
      { trialId: 15, emotion: 'fear', confidence: 83, windows: 18 },
      { trialId: 16, emotion: 'neutral', confidence: 70, windows: 23 },
      { trialId: 17, emotion: 'sad', confidence: 72, windows: 21 },
      { trialId: 18, emotion: 'happy', confidence: 75, windows: 15 },
      { trialId: 19, emotion: 'neutral', confidence: 68, windows: 26 },
      { trialId: 20, emotion: 'fear', confidence: 79, windows: 19 },
      { trialId: 21, emotion: 'happy', confidence: 73, windows: 14 },
      { trialId: 22, emotion: 'neutral', confidence: 67, windows: 24 },
      { trialId: 23, emotion: 'sad', confidence: 74, windows: 22 },
      { trialId: 24, emotion: 'fear', confidence: 80, windows: 18 },
    ]
  }
];

export function generateTrialDetail(datasetId: number, trialId: number): TrialDetail {
  const dataset = mockDatasets[datasetId];
  const trial = dataset.trials.find(t => t.trialId === trialId);
  
  if (!trial) {
    throw new Error(`Trial ${trialId} not found`);
  }

  const emotionDistribution = {
    happy: dataset.trials.filter(t => t.emotion === 'happy').length,
    sad: dataset.trials.filter(t => t.emotion === 'sad').length,
    fear: dataset.trials.filter(t => t.emotion === 'fear').length,
    neutral: dataset.trials.filter(t => t.emotion === 'neutral').length,
  };

  const eegBandPowerByEmotion: Record<string, Record<string, number>> = {
    happy: { delta: 0.38, theta: 0.55, alpha: 0.72, beta: 0.89, gamma: 0.63 },
    sad: { delta: 0.52, theta: 0.68, alpha: 0.58, beta: 0.71, gamma: 0.45 },
    fear: { delta: 0.45, theta: 0.62, alpha: 0.51, beta: 0.85, gamma: 0.72 },
    neutral: { delta: 0.41, theta: 0.48, alpha: 0.54, beta: 0.65, gamma: 0.52 },
  };

  const bandPowers = eegBandPowerByEmotion[trial.emotion];

  const eyeFeaturesByEmotion: Record<string, Record<string, string>> = {
    happy: { blinkRate: '12.4 /min', fixationDur: '284 ms', saccadeAmplitude: '3.8 deg', pupilDiameter: '4.1 mm', eyeOpenness: '0.76' },
    sad: { blinkRate: '8.2 /min', fixationDur: '412 ms', saccadeAmplitude: '2.1 deg', pupilDiameter: '3.2 mm', eyeOpenness: '0.62' },
    fear: { blinkRate: '18.6 /min', fixationDur: '156 ms', saccadeAmplitude: '6.2 deg', pupilDiameter: '4.8 mm', eyeOpenness: '0.89' },
    neutral: { blinkRate: '10.1 /min', fixationDur: '318 ms', saccadeAmplitude: '3.2 deg', pupilDiameter: '3.8 mm', eyeOpenness: '0.71' },
  };

  const eyeFeatures = eyeFeaturesByEmotion[trial.emotion];

  const channelsByEmotion: Record<string, Array<{ channel: string; band: string; value: number }>> = {
    happy: [
      { channel: 'F4', band: 'β', value: 0.91 },
      { channel: 'F3', band: 'β', value: 0.88 },
      { channel: 'AF4', band: 'γ', value: 0.82 },
      { channel: 'Fp1', band: 'α', value: 0.79 },
      { channel: 'Fp2', band: 'α', value: 0.76 },
      { channel: 'Cz', band: 'θ', value: 0.61 },
    ],
    sad: [
      { channel: 'T5', band: 'θ', value: 0.84 },
      { channel: 'T6', band: 'θ', value: 0.81 },
      { channel: 'P3', band: 'α', value: 0.76 },
      { channel: 'P4', band: 'α', value: 0.73 },
      { channel: 'Pz', band: 'β', value: 0.68 },
      { channel: 'O1', band: 'δ', value: 0.59 },
    ],
    fear: [
      { channel: 'F7', band: 'β', value: 0.89 },
      { channel: 'F8', band: 'β', value: 0.87 },
      { channel: 'T3', band: 'γ', value: 0.85 },
      { channel: 'T4', band: 'γ', value: 0.83 },
      { channel: 'C3', band: 'α', value: 0.71 },
      { channel: 'Cz', band: 'θ', value: 0.64 },
    ],
    neutral: [
      { channel: 'Pz', band: 'α', value: 0.78 },
      { channel: 'Oz', band: 'α', value: 0.75 },
      { channel: 'C4', band: 'β', value: 0.68 },
      { channel: 'Cp4', band: 'β', value: 0.65 },
      { channel: 'P3', band: 'θ', value: 0.58 },
      { channel: 'P4', band: 'θ', value: 0.56 },
    ],
  };

  const topChannels = channelsByEmotion[trial.emotion];

  return {
    trialId: trial.trialId,
    subject: dataset.subject,
    session: dataset.session,
    emotion: trial.emotion,
    confidence: trial.confidence,
    emotionDistribution,
    eegBandPower: {
      delta: { value: bandPowers.delta, label: 'δ' },
      theta: { value: bandPowers.theta, label: 'θ' },
      alpha: { value: bandPowers.alpha, label: 'α' },
      beta: { value: bandPowers.beta, label: 'β' },
      gamma: { value: bandPowers.gamma, label: 'γ' },
    },
    eyeSignalFeatures: {
      blinkRate: eyeFeatures.blinkRate,
      meanFixationDuration: eyeFeatures.fixationDur,
      saccadeAmplitude: eyeFeatures.saccadeAmplitude,
      pupilDiameter: eyeFeatures.pupilDiameter,
      eyeOpenness: eyeFeatures.eyeOpenness,
    },
    topContributingChannels: topChannels,
    metadata: dataset.metadata,
  };
}
