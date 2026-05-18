import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const eegFile = formData.get('eeg_file') as File;
    const eyeFile = formData.get('eye_file') as File;

    if (!eegFile || !eyeFile) {
      return NextResponse.json(
        { error: 'Both EEG and eye movement files are required' },
        { status: 400 }
      );
    }

    // Validate file types
    if (!eegFile.name.endsWith('.mat')) {
      return NextResponse.json(
        { error: 'EEG file must be in MATLAB .mat format' },
        { status: 400 }
      );
    }

    if (!eyeFile.name.endsWith('.mat')) {
      return NextResponse.json(
        { error: 'Eye movement file must be in MATLAB .mat format' },
        { status: 400 }
      );
    }

    // Validate file sizes (optional - adjust limits as needed)
    const maxSize = 50 * 1024 * 1024; // 50MB
    if (eegFile.size > maxSize || eyeFile.size > maxSize) {
      return NextResponse.json(
        { error: 'Files must be smaller than 50MB' },
        { status: 400 }
      );
    }

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock prediction - replace with actual model inference using both files
    const emotions = ['happy', 'sad', 'fear', 'neutral', 'angry', 'disgust'];
    const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
    const confidence = Math.random() * 0.3 + 0.7; // Random confidence between 0.7 and 1.0

    return NextResponse.json(
      {
        emotion: randomEmotion,
        confidence: Math.round(confidence * 100) / 100,
        eeg_file: eegFile.name,
        eye_file: eyeFile.name,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[v0] Prediction endpoint error:', error);
    return NextResponse.json(
      { error: 'Failed to process files' },
      { status: 500 }
    );
  }
}
