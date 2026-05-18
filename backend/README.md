# BrainAnalyze Backend 🧠

Python Flask API for EEG emotion detection using your trained .h5 model.

## Quick Start (3 Steps)

### 1️⃣ Add Your Model

```bash
mkdir -p models
cp /path/to/emotion_model.h5 models/
```

### 2️⃣ Install & Run

```bash
# Windows
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py

# macOS/Linux
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

Or use the startup scripts:
- **Windows**: `run.bat`
- **Linux/Mac**: `bash run.sh`

### 3️⃣ API Ready

Backend is now running on:
```
http://localhost:5000
```

Test with:
```bash
curl http://localhost:5000/health
```

## What It Does

1. **Accepts** EEG + eye movement .mat files
2. **Processes** with feature extraction (DE, PSD)
3. **Predicts** using your .h5 model
4. **Returns** 24 trial emotions + confidence + analysis

## File Structure

```
backend/
├── app.py                  # Main Flask API
├── config.py               # Configuration
├── requirements.txt        # Dependencies
├── models/
│   └── emotion_model.h5    # ← PUT YOUR MODEL HERE
├── utils/
│   ├── mat_processor.py    # .mat file handling
│   ├── feature_extractor.py # Feature extraction
│   └── model_inference.py   # Model inference
└── SETUP.md               # Detailed setup guide
```

## API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/health` | GET | Check if backend is running |
| `/analyze` | POST | Analyze EEG files (main endpoint) |
| `/model-info` | GET | Get model info |

## Model Requirements

Your .h5 model should:
- Accept input shape: `(1, 620)` (or batch + 620 features)
- Output shape: `(1, 4)` (4 emotion probabilities)
- Be Keras/TensorFlow format

Quick test:
```python
import tensorflow as tf
model = tf.keras.models.load_model('models/emotion_model.h5')
print(f"Input: {model.input_shape}")
print(f"Output: {model.output_shape}")
```

## Frontend Integration

Update `app/page.tsx` to call the backend:

```typescript
const response = await fetch('http://localhost:5000/analyze', {
  method: 'POST',
  body: formData,  // Contains eeg_file and eye_file
});
```

See `../BACKEND_INTEGRATION.md` for full integration guide.

## Input File Format

**.mat files** containing:
- **EEG**: (62 channels, 24000 samples) = 120 seconds @ 200 Hz
- **Eye** (optional): Eye movement features

## Response Format

```json
{
  "success": true,
  "trials": [
    {
      "trialId": 1,
      "emotion": "happy",
      "confidence": 82,
      "windows": 16,
      "bandPower": { "delta": 0.38, "theta": 0.55, ... },
      "eyeFeatures": { "blink_rate": "12.4 /min", ... }
    }
  ],
  "summary": {
    "totalTrials": 24,
    "emotionDistribution": { "happy": 6, "sad": 6, ... },
    "avgConfidence": 79
  }
}
```

## Troubleshooting

### Model not loading
→ Place .h5 file at `backend/models/emotion_model.h5`

### Shape mismatch
→ Model input should handle 620-feature vectors

### CORS errors
→ Frontend and backend on different localhost ports? Update CORS in `app.py`

### Port already in use
→ Change port in `app.py`: `app.run(port=5001)`

## Performance

- Processing: 30-60 seconds per 24-trial dataset
- Per-window inference: ~0.5-2ms (depends on model size)
- Feature extraction: ~5-10ms per window

## Dependencies

- **Flask**: Web framework
- **TensorFlow/Keras**: Model inference
- **SciPy**: .mat file processing + signal filtering
- **NumPy**: Array operations

See `requirements.txt` for versions.

## Deployment

Ready for production with Gunicorn:

```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

Or Docker:

```dockerfile
FROM python:3.10
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
```

## Documentation

- **Full Setup**: See `SETUP.md`
- **API Reference**: See `API.md`
- **Integration**: See `../BACKEND_INTEGRATION.md`

## Support

Check console logs for debugging:
```
[v0] Loading EEG file: data.mat
[v0] Processing trial 1/24...
[v0] Analysis complete. Emotion distribution: {...}
```

Good luck! 🚀
