# BrainAnalyze - Complete Project Structure

Your emotion detection system is now complete with both frontend and backend!

## 📁 Project Organization

```
v0-project/
├── app/                           # Next.js Frontend (React)
│   ├── page.tsx                   # Upload page
│   ├── results/
│   │   └── page.tsx               # Results display with trial grid
│   ├── api/
│   │   └── predict/               # API routes (if using)
│   └── layout.tsx                 # Root layout
│
├── components/                    # Reusable React components
│   ├── FileUpload.tsx             # File upload UI
│   ├── TrialCard.tsx              # Trial result card
│   ├── Navbar.tsx                 # Navigation bar
│   └── Footer.tsx                 # Footer
│
├── lib/
│   ├── mockDatasets.ts            # Mock data (for testing without backend)
│   └── auth-context.ts            # Auth context
│
├── backend/                       # Python Flask API ← YOUR MODEL GOES HERE
│   ├── app.py                     # Main Flask application
│   ├── config.py                  # Configuration settings
│   ├── requirements.txt           # Python dependencies
│   ├── models/                    # Model directory
│   │   └── emotion_model.h5       # ← PLACE YOUR .H5 MODEL HERE
│   ├── utils/
│   │   ├── mat_processor.py       # .mat file processing
│   │   ├── feature_extractor.py   # Feature extraction (DE, PSD)
│   │   └── model_inference.py     # Model inference wrapper
│   ├── uploads/                   # Temp file storage (auto-created)
│   ├── SETUP.md                   # Detailed setup instructions
│   ├── API.md                     # API documentation
│   └── README.md                  # Quick start guide
│
├── BACKEND_INTEGRATION.md         # Guide to connect frontend + backend
└── public/                        # Static assets
```

## 🚀 Quick Start Guide

### Step 1: Add Your .h5 Model

```bash
# Create models directory
mkdir -p backend/models

# Copy your trained Keras/TensorFlow model
cp /path/to/your/emotion_model.h5 backend/models/
```

### Step 2: Start Backend

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows: venv\Scripts\activate)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run Flask API
python app.py

# You should see: ✓ Model loaded successfully
```

**Backend runs on**: `http://localhost:5000`

### Step 3: Start Frontend

```bash
# In root directory (where package.json is)
npm install
npm run dev

# Frontend runs on: http://localhost:3000
```

### Step 4: Test Integration

1. Open `http://localhost:3000`
2. Upload EEG and eye movement .mat files
3. Click "Analyze Dataset"
4. View results with your model's predictions

## 📊 System Architecture

```
User Browser (Frontend - Next.js React)
        ↓ Upload .mat files
[http://localhost:3000]
        ↓ POST /analyze
Backend (Flask Python)
[http://localhost:5000]
        ↓ Load .h5 model
TensorFlow/Keras Model
[emotion_model.h5]
        ↓ Process features
EEG Processing Pipeline
  • Load .mat file
  • Extract windows (1 sec, 50% overlap)
  • Calculate DE & PSD features
  • Model inference
  • Aggregate to trial level
        ↓ Return JSON
Browser displays 24 trials
  with emotions, confidence,
  band power, eye features
```

## 🧠 What Your Model Should Do

### Input
- Feature vector of size **620** or compatible
  - 62 EEG channels × 5 frequency bands × 2 (DE + PSD)
- Typically flattened array: `(1, 620)`

### Output
- 4 probabilities (one per emotion)
  - happy, sad, fear, neutral
- Shape: `(1, 4)`

### Example Model Test
```python
import tensorflow as tf
import numpy as np

# Load model
model = tf.keras.models.load_model('backend/models/emotion_model.h5')

# Test with dummy input
test_input = np.random.randn(1, 620)
prediction = model.predict(test_input)  # Shape: (1, 4)
emotion_probs = prediction[0]  # 4 probabilities
emotion_idx = np.argmax(emotion_probs)
emotion = ['happy', 'sad', 'fear', 'neutral'][emotion_idx]
confidence = emotion_probs[emotion_idx] * 100
print(f"Emotion: {emotion}, Confidence: {confidence:.1f}%")
```

## 📝 Data Format

### Input .mat Files

**EEG Data**:
- Shape: `(62, 24000)` or `(24000, 62)`
  - 62 channels (10-20 system)
  - 24,000 samples = 120 seconds @ 200 Hz
  - For 24 trials: 62 channels × 576,000 total samples

**Eye Data** (optional):
- Shape: `(5, 24000)` or `(24000, 5)`
  - 5 eye features × samples
  - Examples: blink, saccade, fixation, pupil diameter, eye openness

### Output (API Response)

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
      }
    },
    // ... 23 more trials ...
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

## 🔧 Customization

### Change Model Path
Edit `backend/config.py`:
```python
MODEL_PATH = MODELS_DIR / "your_model_name.h5"
```

### Change API Port
Edit `backend/app.py`:
```python
app.run(host='0.0.0.0', port=5001)  # Changed from 5000
```

### Change Frontend Endpoint
Edit `app/page.tsx`:
```typescript
const response = await fetch('http://localhost:5001/analyze', {
  method: 'POST',
  body: formData,
});
```

### Disable CORS for Specific Domains
Edit `backend/app.py`:
```python
CORS(app, resources={
  r"/analyze": {"origins": ["http://localhost:3000"]}
})
```

## 📚 Documentation

- **Backend Setup**: `backend/SETUP.md`
- **API Reference**: `backend/API.md`
- **Backend Quick Start**: `backend/README.md`
- **Frontend Integration**: `BACKEND_INTEGRATION.md`

## 🧪 Testing

### Without Backend (Mock Data)
Frontend still has mock data in `lib/mockDatasets.ts`. Results page will display these if backend is unavailable.

### With Backend
Upload real .mat files, backend processes with your model.

### Test Backend Directly
```bash
curl -X POST http://localhost:5000/analyze \
  -F "eeg_file=@your_eeg_file.mat" \
  -F "eye_file=@your_eye_file.mat"
```

## 🐛 Troubleshooting

### Backend won't start
```
Error: Module 'tensorflow' not found
→ Run: pip install -r requirements.txt
```

### Model not loading
```
⚠️ Model file not found
→ Place model at: backend/models/emotion_model.h5
```

### CORS errors in browser console
```
Access to fetch blocked by CORS policy
→ Backend not running on http://localhost:5000
→ Check firewall blocking port 5000
```

### Shape mismatch during inference
```
ValueError: Input 0 of layer expects ... but got ...
→ Your model expects different input shape
→ Check feature extraction produces correct size
→ Update window_size or feature extraction if needed
```

### File upload too large
```
Error: File too large
→ Max size is 50MB (configurable in backend/config.py)
```

## 📈 Performance Tips

1. **Optimize Model**: Use TensorFlow Lite for faster inference
2. **Batch Processing**: Process multiple files in parallel
3. **Caching**: Cache features for repeated analyses
4. **GPU**: Install `tensorflow-gpu` if available
5. **Threading**: Use worker threads for file uploads

## 🌐 Deployment

### Local Testing
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`

### Docker
```dockerfile
# Backend
FROM python:3.10
WORKDIR /app/backend
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "app.py"]
```

### Cloud Deployment
- Deploy backend to: AWS Lambda, Google Cloud Run, Heroku, Railway
- Deploy frontend to: Vercel, Netlify, AWS S3

## ✅ Checklist

- [ ] .h5 model placed at `backend/models/emotion_model.h5`
- [ ] Backend dependencies installed: `pip install -r requirements.txt`
- [ ] Backend running on `http://localhost:5000`
- [ ] Frontend running on `http://localhost:3000`
- [ ] Can upload .mat files
- [ ] Can see analysis results with emotions and confidence
- [ ] Results show 24 trials with jumbled emotions
- [ ] Band power visualization displays correctly
- [ ] Eye features show up

## 🎯 Next Steps

1. **Fine-tune backend** for your specific model requirements
2. **Add database** to store analysis history (PostgreSQL/MongoDB)
3. **Add authentication** for user accounts
4. **Deploy to production** for medical professionals
5. **Monitor performance** with logging/analytics

## 💡 Key Points

- **Your model is isolated** in `backend/models/emotion_model.h5`
- **Feature extraction** handles all preprocessing automatically
- **Frontend stays same** - just swaps mock data for real predictions
- **Everything is documented** - check docs for detailed info
- **Extensible** - easy to add new features, models, or analytics

---

**Happy analyzing! Your BrainAnalyze system is ready to go.** 🚀

For detailed setup: See `backend/SETUP.md`
For API docs: See `backend/API.md`
For integration: See `BACKEND_INTEGRATION.md`
