# BrainAnalyze Backend Setup Guide

This is the Python backend for the BrainAnalyze EEG emotion detection system. It processes .mat files containing EEG and eye movement data, extracts features, and runs inference through your trained emotion detection model.

## Project Structure

```
backend/
├── app.py                    # Main Flask API application
├── config.py                 # Configuration settings
├── requirements.txt          # Python dependencies
├── SETUP.md                  # This file
├── utils/
│   ├── __init__.py
│   ├── mat_processor.py     # .MAT file loading and processing
│   ├── feature_extractor.py # Feature extraction (DE, PSD, eye features)
│   └── model_inference.py   # Model inference wrapper
├── models/                   # Directory for .h5 model (CREATE THIS)
│   └── emotion_model.h5     # Your trained Keras/TensorFlow model (PUT HERE)
├── uploads/                  # Temporary upload storage (auto-created)
└── temp/                     # Temporary processing files (auto-created)
```

## Installation

### 1. Create Python Virtual Environment

```bash
cd backend
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

This installs:
- **Flask**: Web framework for API
- **TensorFlow/Keras**: For model inference
- **SciPy**: For .mat file processing and signal filtering
- **NumPy**: Numerical computations
- **Flask-CORS**: Cross-origin requests

## 3. Adding Your .h5 Model

This is the critical step where you insert your trained emotion detection model.

### Steps:

1. **Create models directory** (if not exists):
   ```bash
   mkdir models
   ```

2. **Place your .h5 model file**:
   - Copy your trained model to: `backend/models/emotion_model.h5`
   - The model should be a Keras/TensorFlow model trained on SEED-IV or similar EEG data

3. **Model Requirements**:
   - **Input shape**: Should accept feature vectors (typically 620-1240 features)
     - 62 EEG channels × 5 frequency bands × 2 (DE + PSD) = 620 features per window
     - Can be flattened 1D or reshaped as needed
   - **Output shape**: Should output 4 probabilities (one per emotion class)
     - Order: [happy, sad, fear, neutral]
   - **Format**: Keras/TensorFlow .h5 format

4. **Verify model loads**:
   ```bash
   python -c "import tensorflow as tf; model = tf.keras.models.load_model('models/emotion_model.h5'); print('✓ Model loaded successfully')"
   ```

### Example Model Creation (if you don't have one yet):

```python
import tensorflow as tf
from tensorflow import keras

# Create a simple model for testing
model = keras.Sequential([
    keras.layers.Dense(128, activation='relu', input_shape=(620,)),
    keras.layers.Dropout(0.3),
    keras.layers.Dense(64, activation='relu'),
    keras.layers.Dropout(0.3),
    keras.layers.Dense(32, activation='relu'),
    keras.layers.Dense(4, activation='softmax')  # 4 emotions
])

model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])
model.save('models/emotion_model.h5')
```

## Running the Backend

### Development Mode

```bash
python app.py
```

The API will start on `http://localhost:5000`

### Production Mode (with Gunicorn)

```bash
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## API Endpoints

### 1. Health Check

```
GET /health
```

Returns model status and paths.

### 2. Analyze EEG Data (Main Endpoint)

```
POST /analyze
Content-Type: multipart/form-data

Files:
- eeg_file: .mat file containing EEG data (required)
- eye_file: .mat file containing eye movement data (optional)
```

**Response Example**:
```json
{
  "success": true,
  "trials": [
    {
      "trialId": 1,
      "emotion": "happy",
      "confidence": 82,
      "windows": 16,
      "bandPower": {
        "delta": 0.38,
        "theta": 0.55,
        "alpha": 0.72,
        "beta": 0.89,
        "gamma": 0.63
      },
      "eyeFeatures": {
        "blink_rate": "12.4 /min",
        "fixation_duration": "284 ms",
        ...
      }
    },
    ...
  ],
  "summary": {
    "totalTrials": 24,
    "emotionDistribution": {
      "happy": 6,
      "sad": 6,
      "fear": 6,
      "neutral": 6
    },
    "avgConfidence": 79
  }
}
```

### 3. Model Information

```
GET /model-info
```

Returns info about loaded model and configuration.

## Data Format

### Input (.mat files)

The backend expects .mat files with the following structure:

**EEG Data:**
- Shape: `(channels, samples)` or `(samples, channels)`
- 62 channels (10-20 system standard)
- Sampling rate: 200 Hz
- Typical size for 120-second trial: (62, 24000)

**Eye Movement Data (optional):**
- Shape: `(features, samples)` or `(samples, features)`
- Features: blink, saccade, fixation, pupil diameter, etc.

### Processing Pipeline

1. **Load .mat files** → Extract EEG and eye data
2. **Split into trials** → 24 trials × 120 seconds each
3. **Extract windows** → 1-second windows with 50% overlap
4. **Extract features** → DE (Differential Entropy) and PSD (Power Spectral Density)
   - 5 frequency bands: δ, θ, α, β, γ
   - 62 channels
   - Total: 62 × 5 × 2 = 620 features per window
5. **Model inference** → Predict emotion for each window
6. **Aggregate** → Vote across windows to get trial-level emotion
7. **Return results** → 24 trial predictions with analysis

## Configuration

Edit `config.py` to customize:

- **SEED_IV_CONFIG**: Channel count, sampling rate, emotion classes
- **FEATURE_CONFIG**: Window size, frequency bands, stride
- **MAX_UPLOAD_SIZE**: Maximum file size (default: 50MB)

## Troubleshooting

### Model not loading

```
⚠️ Model file not found at backend/models/emotion_model.h5
```

**Solution**: Place your .h5 model at `backend/models/emotion_model.h5`

### Input shape mismatch

If you get shape errors during prediction, check:
- Model expects input of shape `(1, 620)` or similar
- Feature extraction should produce 620 values

### CORS errors

CORS is already enabled in Flask. If issues persist, update `config.py`:

```python
CORS(app, origins=['http://localhost:3000', 'http://localhost:8080'])
```

## Integration with Frontend

The frontend at `/app` automatically connects to:
- `http://localhost:5000/analyze` for file uploads

Update the frontend API endpoint if running backend on different port:

**Frontend file**: `app/page.tsx`
```typescript
const response = await fetch('http://localhost:5000/analyze', {
  method: 'POST',
  body: formData,
});
```

## Performance Tips

1. **Model optimization**: Use TensorFlow Lite or quantization for faster inference
2. **Batch processing**: Process multiple windows in parallel
3. **Caching**: Cache feature extraction for repeated analyses
4. **GPU acceleration**: Install `tensorflow-gpu` for faster predictions

## Development Notes

- Feature extraction is based on SEED-IV dataset specifications
- Differential Entropy is approximated from signal power
- Eye features are estimated from available data (can be refined with actual eye-tracking data)
- Band powers are normalized to 0-1 range for visualization

## Next Steps

1. Train your emotion detection model on SEED-IV or similar dataset
2. Save as Keras .h5 format
3. Place in `backend/models/emotion_model.h5`
4. Start backend: `python app.py`
5. Frontend will automatically use real predictions instead of mock data

Good luck! 🧠
