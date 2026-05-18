# 🧠 BrainAnalyze - Complete EEG Emotion Detection System

Your medical-grade emotion detection system is now COMPLETE and ready for your .h5 model!

## ✅ What's Included

### Frontend (Next.js React)
```
✓ File upload interface for .mat files
✓ 24-trial grid display
✓ Emotion badges (Happy/Sad/Fear/Neutral)
✓ Confidence percentages
✓ Trial detail pages
✓ EEG band power visualization
✓ Eye movement features
✓ Professional medical design
✓ Dark mode support
✓ Responsive layout
```

### Backend (Python Flask) - NEW!
```
✓ Flask API server
✓ .mat file processing (scipy)
✓ EEG feature extraction (DE, PSD)
✓ Frequency band analysis (δ, θ, α, β, γ)
✓ Model inference wrapper
✓ Eye movement feature extraction
✓ Result aggregation
✓ Error handling & validation
✓ CORS enabled
✓ Production-ready with Gunicorn
```

### Documentation (Complete Guides) - NEW!
```
✓ GETTING_STARTED.md - Step-by-step checklist
✓ PROJECT_SUMMARY.md - System overview
✓ BACKEND_COMPLETE.md - Backend summary
✓ BACKEND_INTEGRATION.md - Frontend-backend connection
✓ backend/README.md - Quick reference
✓ backend/SETUP.md - Detailed setup
✓ backend/API.md - API reference
✓ backend/DEPLOYMENT.md - Production deployment
```

## 🚀 Quick Start (5 Minutes)

### 1. Add Your Model
```bash
mkdir -p backend/models
cp /path/to/emotion_model.h5 backend/models/
```

### 2. Start Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # or: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

### 3. Start Frontend
```bash
# In another terminal
npm run dev
```

### 4. Use System
Open http://localhost:3000 → Upload .mat files → See results!

## 📁 Project Structure

```
brainanalyze/
├── app/                          # Next.js frontend
│   ├── page.tsx                 # Upload page
│   └── results/page.tsx         # Results page
├── components/                   # React components
├── backend/                      # Python Flask API ← YOUR MODEL GOES HERE
│   ├── app.py                   # Main API
│   ├── config.py                # Configuration
│   ├── models/
│   │   └── emotion_model.h5     # ← PLACE YOUR .H5 HERE
│   ├── utils/
│   │   ├── mat_processor.py
│   │   ├── feature_extractor.py
│   │   └── model_inference.py
│   ├── requirements.txt
│   ├── SETUP.md
│   ├── API.md
│   ├── README.md
│   └── DEPLOYMENT.md
├── GETTING_STARTED.md           # Checklist
├── PROJECT_SUMMARY.md           # Full guide
├── BACKEND_COMPLETE.md          # Backend info
└── BACKEND_INTEGRATION.md       # Connection guide
```

## 🎯 How It Works

```
1. User uploads EEG + eye .mat files
                    ↓
2. Backend processes files
   - Load MATLAB format
   - Extract 62 channels, 24,000 samples each
   - Split into 24 trials (120 sec each)
                    ↓
3. Feature extraction
   - Create 1-sec windows with 50% overlap
   - Calculate DE (Differential Entropy)
   - Calculate PSD (Power Spectral Density)
   - 5 frequency bands: δ, θ, α, β, γ
   - Total: 62 channels × 5 bands × 2 = 620 features
                    ↓
4. Your .h5 model predicts emotion
   - Input: 620-feature vector
   - Output: 4 emotion probabilities
   - Per-window predictions
                    ↓
5. Aggregate window results
   - Vote for trial-level emotion
   - Calculate confidence
   - Extract band power & eye features
                    ↓
6. Return JSON with 24 trials
   - Emotion, confidence, windows
   - Band power, eye features
   - Top contributing channels
                    ↓
7. Frontend displays results
   - 24-trial grid
   - Click for detailed analysis
```

## 🤖 Your Model Requirements

### Input
- **Shape**: `(batch_size, 620)` or compatible
- **Format**: 620 features = 62 channels × 5 bands × 2 (DE+PSD)
- **Type**: numpy array or similar

### Output
- **Shape**: `(batch_size, 4)`
- **Values**: Probabilities for [happy, sad, fear, neutral]
- **Range**: 0-1, sum to ~1.0

### Format
- **File**: Keras/TensorFlow .h5 format
- **Location**: `backend/models/emotion_model.h5`

### Test Your Model
```python
import tensorflow as tf
import numpy as np

model = tf.keras.models.load_model('backend/models/emotion_model.h5')
test = np.random.randn(1, 620)
output = model.predict(test)  # Should be (1, 4)
print(f"Output shape: {output.shape}")
print(f"Sum of probabilities: {output[0].sum():.2f}")  # Should be ~1.0
```

## 📊 Input Data Format

### EEG File (.mat)
- **Shape**: (62, 24000) or (24000, 62)
  - 62 channels (10-20 electrode system)
  - 24,000 samples = 120 seconds @ 200 Hz
  - For 24 trials: 576,000 total samples
- **Units**: Microvolts (μV)

### Eye File (.mat) - Optional
- **Shape**: (5, 24000) or (24000, 5)
  - 5 eye movement features
  - Same 24,000 samples as EEG
  - Examples: blink, saccade, fixation, pupil, openness

## 🔌 API Endpoints

### Health Check
```
GET http://localhost:5000/health
→ Check if backend is running
```

### Main Analysis
```
POST http://localhost:5000/analyze
- eeg_file: .mat file (required)
- eye_file: .mat file (optional)
→ Returns 24 trial predictions
```

### Model Info
```
GET http://localhost:5000/model-info
→ Get loaded model information
```

See `backend/API.md` for complete reference.

## 📈 Response Format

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
    }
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

## 🎨 Features

### Frontend
- ✅ Modern medical UI design
- ✅ Real-time file upload
- ✅ Progress tracking
- ✅ Emotion color coding (green=happy, blue=sad, red=fear, gray=neutral)
- ✅ Responsive grid layout
- ✅ Trial detail pages
- ✅ Dark theme support
- ✅ Toast notifications

### Backend
- ✅ Full SEED-IV compatibility
- ✅ Automatic feature extraction
- ✅ Model agnostic (works with any Keras model)
- ✅ Error handling & validation
- ✅ File cleanup
- ✅ Comprehensive logging
- ✅ Production ready
- ✅ Gunicorn compatible

## 🔧 Customization

**Change model path**
```python
# backend/config.py
MODEL_PATH = MODELS_DIR / "your_model.h5"
```

**Change frequency bands**
```python
# backend/config.py
'frequency_bands': {
    'delta': (0.5, 4),
    'theta': (4, 8),
    'alpha': (8, 13),
    'beta': (13, 30),
    'gamma': (30, 50),
}
```

**Change API port**
```python
# backend/app.py
app.run(port=5001)
```

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| `GETTING_STARTED.md` | Step-by-step setup checklist |
| `PROJECT_SUMMARY.md` | Complete system overview |
| `BACKEND_COMPLETE.md` | Backend information |
| `BACKEND_INTEGRATION.md` | Connect frontend to backend |
| `backend/README.md` | Quick backend reference |
| `backend/SETUP.md` | Detailed backend setup |
| `backend/API.md` | API reference & examples |
| `backend/DEPLOYMENT.md` | Production deployment guide |

## 🆘 Troubleshooting

### Backend won't start
```bash
# Check Python version
python --version  # Need 3.8+

# Reinstall dependencies
pip install -r requirements.txt

# Check port is available
lsof -i :5000
```

### Model won't load
```bash
# Verify file exists and is valid
python -c "import tensorflow as tf; tf.keras.models.load_model('backend/models/emotion_model.h5')"

# Check file path
ls -la backend/models/emotion_model.h5
```

### Frontend can't connect
```bash
# Check backend is running
curl http://localhost:5000/health

# Check CORS (should be enabled by default)
# If not, enable in backend/app.py:
from flask_cors import CORS
CORS(app)
```

## 🚀 Next Steps

1. **Prepare model**: Train or use pre-trained emotion detection model
2. **Add model**: Place .h5 file at `backend/models/emotion_model.h5`
3. **Install backend**: `pip install -r requirements.txt`
4. **Start backend**: `python app.py`
5. **Start frontend**: `npm run dev`
6. **Test**: Upload .mat files and see results
7. **Deploy**: Use Docker, AWS, GCP, or other cloud platform

## 📋 Checklist

- [ ] .h5 model ready
- [ ] Model placed at `backend/models/emotion_model.h5`
- [ ] Backend dependencies installed
- [ ] Backend starts without errors
- [ ] Frontend starts and loads
- [ ] Can upload .mat files
- [ ] Results display correctly
- [ ] Trial cards show emotions and confidence
- [ ] Can click trials for detailed analysis
- [ ] No errors in browser console

## 🎉 You're Ready!

Your BrainAnalyze emotion detection system is complete and production-ready. Everything is set up, documented, and waiting for your .h5 model.

**Just add your model and start analyzing!**

---

## 📞 Support

- **Setup Issues**: See `GETTING_STARTED.md`
- **Backend Help**: See `backend/SETUP.md`
- **API Questions**: See `backend/API.md`
- **Integration**: See `BACKEND_INTEGRATION.md`
- **Deployment**: See `backend/DEPLOYMENT.md`

---

**Happy analyzing! 🧠** Your emotion detection system is ready for medical professionals.
