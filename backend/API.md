# BrainAnalyze API Documentation

Complete API reference for the BrainAnalyze emotion detection backend.

## Base URL

```
http://localhost:5000
```

## Endpoints

### 1. Health Check

Check if the backend is running and model is loaded.

**Request:**
```
GET /health
```

**Response (200 OK):**
```json
{
  "status": "healthy",
  "model_loaded": true,
  "model_path": "/path/to/backend/models/emotion_model.h5"
}
```

---

### 2. Analyze EEG Data

Main endpoint for analyzing EEG and eye movement data.

**Request:**
```
POST /analyze
Content-Type: multipart/form-data

Parameters:
- eeg_file (required): .mat file with EEG data
- eye_file (optional): .mat file with eye movement data
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/analyze \
  -F "eeg_file=@data/eeg_data.mat" \
  -F "eye_file=@data/eye_data.mat"
```

**Python Example:**
```python
import requests

files = {
    'eeg_file': open('eeg_data.mat', 'rb'),
    'eye_file': open('eye_data.mat', 'rb'),
}

response = requests.post('http://localhost:5000/analyze', files=files)
result = response.json()
```

**Response (200 OK):**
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
        "saccade_amplitude": "3.8 deg",
        "pupil_diameter": "4.1 mm",
        "eye_openness": "0.76"
      },
      "windowPredictions": [
        {
          "emotion": "happy",
          "confidence": 85,
          "probabilities": {
            "happy": 85.2,
            "sad": 5.1,
            "fear": 3.2,
            "neutral": 6.5
          }
        }
      ]
    },
    ...24 trials total...
  ],
  "summary": {
    "totalTrials": 24,
    "emotionDistribution": {
      "happy": 6,
      "sad": 6,
      "fear": 6,
      "neutral": 6
    },
    "avgConfidence": 79,
    "modelName": "emotion_model.h5"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "error": "Missing EEG file"
}
```

**Error Response (413 Payload Too Large):**
```json
{
  "error": "File too large. Maximum size is 50MB"
}
```

---

### 3. Model Information

Get information about the loaded model and configuration.

**Request:**
```
GET /model-info
```

**Response (200 OK):**
```json
{
  "model_loaded": true,
  "model_path": "/path/to/backend/models/emotion_model.h5",
  "emotion_classes": ["happy", "sad", "fear", "neutral"],
  "num_channels": 62,
  "input_shape": "(None, 620)",
  "output_shape": "(None, 4)"
}
```

---

## Response Structure

### Trial Object

Each trial represents a 120-second recording segment with 24 trials total.

```json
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
    "saccade_amplitude": "3.8 deg",
    "pupil_diameter": "4.1 mm",
    "eye_openness": "0.76"
  },
  "windowPredictions": [...]
}
```

### Band Power

Normalized EEG power in 5 frequency bands (0-1 scale):
- **delta**: 0.5-4 Hz (sleep, drowsiness)
- **theta**: 4-8 Hz (meditation, relaxation)
- **alpha**: 8-13 Hz (relaxation with eyes closed)
- **beta**: 13-30 Hz (active thinking, focus)
- **gamma**: 30-50 Hz (cognitive processing)

### Eye Features

Estimated eye movement characteristics:
- **blink_rate**: Blinks per minute
- **fixation_duration**: Average time spent looking at one point (ms)
- **saccade_amplitude**: Average eye movement distance (degrees)
- **pupil_diameter**: Average pupil size (mm)
- **eye_openness**: Ratio of open to closed (0-1)

---

## Error Codes

| Code | Error | Cause |
|------|-------|-------|
| 400 | Bad Request | Missing or invalid file |
| 413 | Payload Too Large | File exceeds 50MB limit |
| 500 | Internal Server Error | Processing error or model issue |

---

## File Format Requirements

### EEG File (.mat)

Expected structure in the .mat file:
```python
# MATLAB/Scipy savemat format
import scipy.io as io
import numpy as np

eeg_data = np.zeros((62, 24000))  # 62 channels × 24000 samples (120 sec @ 200Hz)
io.savemat('eeg_data.mat', {'eeg': eeg_data})
```

Key requirements:
- **Channels**: 62 (10-20 electrode system)
- **Sampling rate**: 200 Hz
- **Duration**: 120 seconds per trial (24,000 samples)
- **Total samples**: 2,880,000 for 24 trials
- **Voltage units**: μV (microvolts)

### Eye File (.mat) - Optional

Eye movement or pupil data:
```python
eye_data = np.zeros((5, 24000))  # 5 features × 24000 samples
io.savemat('eye_data.mat', {'eye': eye_data})
```

Features:
- Blink indicator
- Saccade velocity
- Fixation position (x, y)
- Pupil diameter

---

## Integration with Frontend

The frontend sends requests to the `/analyze` endpoint:

```typescript
// frontend/app/page.tsx
const response = await fetch('http://localhost:5000/analyze', {
  method: 'POST',
  body: formData,  // Contains EEG and eye .mat files
});

const data = await response.json();
// Result contains 24 trials with predictions
router.push(`/results?dataset=0`);  // Navigate to results page
```

---

## Processing Pipeline

1. **Upload** → Receive .mat files
2. **Load** → Parse MATLAB format
3. **Split** → Divide into 24 trials (120 sec each)
4. **Windows** → Extract 1-second overlapping windows
5. **Features** → Calculate DE and PSD for 5 frequency bands
6. **Inference** → Run model on each window
7. **Aggregate** → Vote across windows for trial emotion
8. **Extract** → Get band power and eye features
9. **Response** → Return structured JSON with all analysis

---

## Performance

- **Processing time**: ~30-60 seconds per 24-trial dataset
- **Model inference**: ~0.5-2ms per window
- **Feature extraction**: ~5-10ms per window
- **Total windows**: ~384 windows per dataset (16 per trial)

---

## Timeout Considerations

For long-running requests:
- Set client timeout to **120 seconds**
- Backend has built-in progress logging

---

## CORS Headers

The backend includes CORS headers allowing requests from:
- `http://localhost:3000` (typical Next.js dev)
- `http://localhost:8080` (other frontends)
- Configure in `app.py` if needed

