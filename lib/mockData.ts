export interface Trial {
  id: number;
  emotion: 'happy' | 'sad' | 'fear' | 'neutral' | 'angry' | 'disgust';
  confidence: number;
  windows: number;
  bandPower: {
    delta: number;
    theta: number;
    alpha: number;
    beta: number;
    gamma: number;
  };
  eyeFeatures: {
    blinkRate: number;
    fixationDur: number;
    saccadeAmp: number;
    pupilDiam: number;
    eyeOpenness: number;
  };
  topChannels: Array<{
    channel: string;
    band: string;
    value: number;
  }>;
}

export interface AnalysisResult {
  subject: string;
  session: number;
  filename: string;
  channels: number;
  eyeFeatures: number;
  freqBands: number;
  trials: Trial[];
  avgConfidence: number;
  emotionCounts: {
    happy: number;
    sad: number;
    fear: number;
    neutral: number;
    angry: number;
    disgust: number;
  };
}

export const MOCK_DATASETS: AnalysisResult[] = [
  {
    subject: 'S01',
    session: 1,
    filename: '1_20160518.mat',
    channels: 62,
    eyeFeatures: 31,
    freqBands: 5,
    avgConfidence: 0.813,
    emotionCounts: {
      happy: 10,
      sad: 6,
      fear: 5,
      neutral: 3,
      angry: 0,
      disgust: 0,
    },
    trials: [
      {
        id: 1,
        emotion: 'happy',
        confidence: 0.876,
        windows: 12,
        bandPower: {
          delta: 0.38,
          theta: 0.55,
          alpha: 0.72,
          beta: 0.89,
          gamma: 0.63,
        },
        eyeFeatures: {
          blinkRate: 14.2,
          fixationDur: 284,
          saccadeAmp: 3.8,
          pupilDiam: 4.1,
          eyeOpenness: 0.76,
        },
        topChannels: [
          { channel: 'F4', band: 'β', value: 0.91 },
          { channel: 'F3', band: 'β', value: 0.88 },
          { channel: 'AF4', band: 'γ', value: 0.82 },
          { channel: 'Fp1', band: 'α', value: 0.79 },
          { channel: 'Fp2', band: 'α', value: 0.76 },
          { channel: 'Cz', band: 'θ', value: 0.61 },
        ],
      },
      {
        id: 2,
        emotion: 'sad',
        confidence: 0.805,
        windows: 23,
        bandPower: {
          delta: 0.42,
          theta: 0.68,
          alpha: 0.55,
          beta: 0.44,
          gamma: 0.51,
        },
        eyeFeatures: {
          blinkRate: 16.8,
          fixationDur: 312,
          saccadeAmp: 2.1,
          pupilDiam: 3.8,
          eyeOpenness: 0.68,
        },
        topChannels: [
          { channel: 'P3', band: 'θ', value: 0.72 },
          { channel: 'P4', band: 'θ', value: 0.68 },
          { channel: 'O1', band: 'α', value: 0.61 },
          { channel: 'O2', band: 'α', value: 0.58 },
          { channel: 'Pz', band: 'θ', value: 0.65 },
          { channel: 'Cz', band: 'β', value: 0.42 },
        ],
      },
      {
        id: 3,
        emotion: 'neutral',
        confidence: 0.742,
        windows: 49,
        bandPower: {
          delta: 0.35,
          theta: 0.48,
          alpha: 0.61,
          beta: 0.52,
          gamma: 0.45,
        },
        eyeFeatures: {
          blinkRate: 12.5,
          fixationDur: 256,
          saccadeAmp: 4.2,
          pupilDiam: 3.9,
          eyeOpenness: 0.81,
        },
        topChannels: [
          { channel: 'Cz', band: 'α', value: 0.65 },
          { channel: 'Pz', band: 'α', value: 0.61 },
          { channel: 'Oz', band: 'θ', value: 0.48 },
          { channel: 'C3', band: 'β', value: 0.52 },
          { channel: 'C4', band: 'β', value: 0.51 },
          { channel: 'Fz', band: 'γ', value: 0.38 },
        ],
      },
      {
        id: 4,
        emotion: 'happy',
        confidence: 0.821,
        windows: 32,
        bandPower: {
          delta: 0.32,
          theta: 0.51,
          alpha: 0.78,
          beta: 0.85,
          gamma: 0.67,
        },
        eyeFeatures: {
          blinkRate: 13.1,
          fixationDur: 298,
          saccadeAmp: 3.5,
          pupilDiam: 4.2,
          eyeOpenness: 0.79,
        },
        topChannels: [
          { channel: 'F4', band: 'β', value: 0.89 },
          { channel: 'F3', band: 'β', value: 0.82 },
          { channel: 'AF4', band: 'α', value: 0.81 },
          { channel: 'AF3', band: 'α', value: 0.78 },
          { channel: 'Fp2', band: 'γ', value: 0.71 },
          { channel: 'Fp1', band: 'γ', value: 0.68 },
        ],
      },
      {
        id: 5,
        emotion: 'fear',
        confidence: 0.756,
        windows: 22,
        bandPower: {
          delta: 0.45,
          theta: 0.72,
          alpha: 0.48,
          beta: 0.65,
          gamma: 0.58,
        },
        eyeFeatures: {
          blinkRate: 18.2,
          fixationDur: 198,
          saccadeAmp: 5.1,
          pupilDiam: 4.5,
          eyeOpenness: 0.88,
        },
        topChannels: [
          { channel: 'T3', band: 'θ', value: 0.75 },
          { channel: 'T4', band: 'θ', value: 0.72 },
          { channel: 'T5', band: 'β', value: 0.68 },
          { channel: 'T6', band: 'β', value: 0.65 },
          { channel: 'P3', band: 'α', value: 0.52 },
          { channel: 'P4', band: 'α', value: 0.48 },
        ],
      },
      {
        id: 6,
        emotion: 'sad',
        confidence: 0.792,
        windows: 40,
        bandPower: {
          delta: 0.43,
          theta: 0.65,
          alpha: 0.52,
          beta: 0.41,
          gamma: 0.48,
        },
        eyeFeatures: {
          blinkRate: 17.4,
          fixationDur: 328,
          saccadeAmp: 1.9,
          pupilDiam: 3.7,
          eyeOpenness: 0.65,
        },
        topChannels: [
          { channel: 'O1', band: 'θ', value: 0.68 },
          { channel: 'O2', band: 'θ', value: 0.65 },
          { channel: 'P3', band: 'α', value: 0.58 },
          { channel: 'P4', band: 'α', value: 0.55 },
          { channel: 'Pz', band: 'β', value: 0.38 },
          { channel: 'Oz', band: 'β', value: 0.35 },
        ],
      },
    ],
  },
  {
    subject: 'S02',
    session: 2,
    filename: '2_20160519.mat',
    channels: 62,
    eyeFeatures: 31,
    freqBands: 5,
    avgConfidence: 0.841,
    emotionCounts: {
      happy: 12,
      sad: 4,
      fear: 3,
      neutral: 5,
      angry: 1,
      disgust: 0,
    },
    trials: [
      {
        id: 1,
        emotion: 'happy',
        confidence: 0.912,
        windows: 28,
        bandPower: {
          delta: 0.31,
          theta: 0.49,
          alpha: 0.81,
          beta: 0.92,
          gamma: 0.71,
        },
        eyeFeatures: {
          blinkRate: 11.2,
          fixationDur: 267,
          saccadeAmp: 3.9,
          pupilDiam: 4.3,
          eyeOpenness: 0.84,
        },
        topChannels: [
          { channel: 'F4', band: 'β', value: 0.95 },
          { channel: 'F3', band: 'β', value: 0.91 },
          { channel: 'AF4', band: 'γ', value: 0.85 },
          { channel: 'Fp1', band: 'α', value: 0.83 },
          { channel: 'Fp2', band: 'α', value: 0.81 },
          { channel: 'Fz', band: 'θ', value: 0.58 },
        ],
      },
      {
        id: 2,
        emotion: 'happy',
        confidence: 0.878,
        windows: 35,
        bandPower: {
          delta: 0.29,
          theta: 0.52,
          alpha: 0.77,
          beta: 0.88,
          gamma: 0.68,
        },
        eyeFeatures: {
          blinkRate: 12.8,
          fixationDur: 289,
          saccadeAmp: 3.6,
          pupilDiam: 4.0,
          eyeOpenness: 0.82,
        },
        topChannels: [
          { channel: 'F4', band: 'β', value: 0.89 },
          { channel: 'F3', band: 'β', value: 0.87 },
          { channel: 'AF4', band: 'α', value: 0.79 },
          { channel: 'AF3', band: 'α', value: 0.76 },
          { channel: 'Fp2', band: 'γ', value: 0.72 },
          { channel: 'Fp1', band: 'γ', value: 0.69 },
        ],
      },
      {
        id: 3,
        emotion: 'sad',
        confidence: 0.802,
        windows: 18,
        bandPower: {
          delta: 0.41,
          theta: 0.67,
          alpha: 0.54,
          beta: 0.43,
          gamma: 0.50,
        },
        eyeFeatures: {
          blinkRate: 16.2,
          fixationDur: 315,
          saccadeAmp: 2.2,
          pupilDiam: 3.8,
          eyeOpenness: 0.67,
        },
        topChannels: [
          { channel: 'P3', band: 'θ', value: 0.71 },
          { channel: 'P4', band: 'θ', value: 0.67 },
          { channel: 'O1', band: 'α', value: 0.60 },
          { channel: 'O2', band: 'α', value: 0.57 },
          { channel: 'Pz', band: 'θ', value: 0.64 },
          { channel: 'Cz', band: 'β', value: 0.41 },
        ],
      },
      {
        id: 4,
        emotion: 'neutral',
        confidence: 0.758,
        windows: 42,
        bandPower: {
          delta: 0.36,
          theta: 0.50,
          alpha: 0.63,
          beta: 0.54,
          gamma: 0.47,
        },
        eyeFeatures: {
          blinkRate: 13.0,
          fixationDur: 271,
          saccadeAmp: 4.0,
          pupilDiam: 3.95,
          eyeOpenness: 0.80,
        },
        topChannels: [
          { channel: 'Cz', band: 'α', value: 0.67 },
          { channel: 'Pz', band: 'α', value: 0.63 },
          { channel: 'Oz', band: 'θ', value: 0.50 },
          { channel: 'C3', band: 'β', value: 0.54 },
          { channel: 'C4', band: 'β', value: 0.53 },
          { channel: 'Fz', band: 'γ', value: 0.40 },
        ],
      },
    ],
  },
  {
    subject: 'S03',
    session: 1,
    filename: '3_20160520.mat',
    channels: 62,
    eyeFeatures: 31,
    freqBands: 5,
    avgConfidence: 0.798,
    emotionCounts: {
      happy: 8,
      sad: 7,
      fear: 4,
      neutral: 4,
      angry: 1,
      disgust: 0,
    },
    trials: [
      {
        id: 1,
        emotion: 'fear',
        confidence: 0.834,
        windows: 19,
        bandPower: {
          delta: 0.46,
          theta: 0.74,
          alpha: 0.50,
          beta: 0.68,
          gamma: 0.61,
        },
        eyeFeatures: {
          blinkRate: 19.1,
          fixationDur: 185,
          saccadeAmp: 5.3,
          pupilDiam: 4.6,
          eyeOpenness: 0.91,
        },
        topChannels: [
          { channel: 'T3', band: 'θ', value: 0.77 },
          { channel: 'T4', band: 'θ', value: 0.74 },
          { channel: 'T5', band: 'β', value: 0.71 },
          { channel: 'T6', band: 'β', value: 0.68 },
          { channel: 'P3', band: 'α', value: 0.54 },
          { channel: 'P4', band: 'α', value: 0.50 },
        ],
      },
      {
        id: 2,
        emotion: 'sad',
        confidence: 0.816,
        windows: 31,
        bandPower: {
          delta: 0.42,
          theta: 0.63,
          alpha: 0.50,
          beta: 0.39,
          gamma: 0.46,
        },
        eyeFeatures: {
          blinkRate: 17.8,
          fixationDur: 334,
          saccadeAmp: 1.8,
          pupilDiam: 3.6,
          eyeOpenness: 0.62,
        },
        topChannels: [
          { channel: 'O1', band: 'θ', value: 0.66 },
          { channel: 'O2', band: 'θ', value: 0.63 },
          { channel: 'P3', band: 'α', value: 0.56 },
          { channel: 'P4', band: 'α', value: 0.53 },
          { channel: 'Pz', band: 'β', value: 0.36 },
          { channel: 'Oz', band: 'β', value: 0.33 },
        ],
      },
    ],
  },
];

export function getRandomDataset(): AnalysisResult {
  const randomIndex = Math.floor(Math.random() * MOCK_DATASETS.length);
  return MOCK_DATASETS[randomIndex];
}
