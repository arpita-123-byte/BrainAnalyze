# Getting Started - Complete Checklist

Follow this checklist to get your BrainAnalyze system working with your .h5 model.

## 🎯 Phase 1: Prepare Your Model

- [ ] You have a trained emotion detection .h5 model
- [ ] Model is in Keras/TensorFlow format
- [ ] Model accepts input shape compatible with 620 features
- [ ] Model outputs 4 probabilities (happy, sad, fear, neutral)

**Optional - Test your model:**
```bash
python -c "import tensorflow as tf; m = tf.keras.models.load_model('your_model.h5'); print(f'Input: {m.input_shape}, Output: {m.output_shape}')"
```

## 🔧 Phase 2: Backend Setup

### Create Backend Structure
- [ ] Verify `backend/` folder exists in project root
- [ ] Verify these files exist in `backend/`:
  - [ ] `app.py`
  - [ ] `config.py`
  - [ ] `requirements.txt`
  - [ ] `utils/mat_processor.py`
  - [ ] `utils/feature_extractor.py`
  - [ ] `utils/model_inference.py`

### Install Dependencies
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
```

- [ ] Virtual environment created
- [ ] All dependencies installed (check for errors)

### Add Your Model
```bash
mkdir -p backend/models
cp /path/to/your/emotion_model.h5 backend/models/
```

- [ ] `backend/models/emotion_model.h5` exists
- [ ] File size > 0 (not corrupted)

### Start Backend
```bash
# From backend/ directory with venv activated
python app.py
```

Expected output:
```
🧠 BrainAnalyze Backend - EEG Emotion Detection
============================================================
Model path: .../backend/models/emotion_model.h5
Model loaded: True
============================================================
```

- [ ] Backend starts without errors
- [ ] Message says "Model loaded: True"
- [ ] Backend is listening on `http://localhost:5000`

### Test Backend
```bash
# In another terminal
curl http://localhost:5000/health

# Expected response:
# {"status": "healthy", "model_loaded": true, ...}
```

- [ ] `/health` endpoint returns 200 OK
- [ ] Shows `"model_loaded": true`

## 🎨 Phase 3: Frontend Setup

### Verify Frontend Files
- [ ] `app/page.tsx` exists (upload page)
- [ ] `app/results/page.tsx` exists (results page)
- [ ] `components/TrialCard.tsx` exists
- [ ] `lib/mockDatasets.ts` exists (for testing)

### Update Frontend to Call Backend (Optional)
If you want to use the real backend instead of mock data:

Edit `app/page.tsx`:
- [ ] Find `handlePredict` function
- [ ] Replace with backend call (see `BACKEND_INTEGRATION.md`)
- [ ] Verify endpoint: `http://localhost:5000/analyze`

### Start Frontend
```bash
# From project root
npm install  # If not done already
npm run dev
```

Expected output:
```
> next dev
- ready started server on 0.0.0.0:3000
- event compiled client and server successfully
```

- [ ] Frontend starts without errors
- [ ] Available on `http://localhost:3000`
- [ ] Can see the upload page

## ✅ Phase 4: Integration Testing

### Test 1: Backend is Accessible
1. [ ] Open `http://localhost:5000/health` in browser
2. [ ] See JSON response with status

### Test 2: Frontend Can Call Backend
1. [ ] Open `http://localhost:3000` in browser
2. [ ] Prepare test .mat files (EEG + eye data)
3. [ ] Click "Upload Files"
4. [ ] Select your test .mat files
5. [ ] Click "Analyze Dataset"
6. [ ] Wait for processing (30-60 seconds)
7. [ ] Check browser console for errors (press F12)

### Test 3: Results Display
- [ ] Results page shows 24 trials
- [ ] Each trial shows:
  - [ ] Trial number
  - [ ] Emotion (happy/sad/fear/neutral)
  - [ ] Confidence percentage
  - [ ] Progress bar
  - [ ] Number of windows

### Test 4: Detailed Trial Analysis
1. [ ] Click on a trial card
2. [ ] Verify trial detail page loads
3. [ ] See:
  - [ ] Emotion prediction
  - [ ] Confidence score
  - [ ] EEG band power (δ, θ, α, β, γ)
  - [ ] Eye signal features
  - [ ] Top contributing channels

## 🐛 Phase 5: Troubleshooting

### If Backend Won't Start

**Error: "No module named 'tensorflow'"**
```bash
# In backend/ with venv activated
pip install tensorflow
```

**Error: "ModuleNotFoundError: No module named 'flask'"**
```bash
pip install -r requirements.txt
```

**Error: "Port 5000 already in use"**
```bash
# Find what's using port 5000
lsof -i :5000

# Or change port in backend/app.py:
app.run(port=5001)
```

- [ ] Backend starts successfully

### If Frontend Can't Connect to Backend

**Error: "Failed to fetch" in browser console**
```bash
# Check backend is running
curl http://localhost:5000/health

# Check CORS is enabled (should be by default)
# If not, add to backend/app.py:
from flask_cors import CORS
CORS(app)
```

- [ ] Frontend can make API requests

### If Model Doesn't Load

**Error: "Model file not found at..."**
```bash
# Verify file location
ls backend/models/emotion_model.h5

# If file doesn't exist:
cp /path/to/your/emotion_model.h5 backend/models/
```

**Error: "...is not a valid TensorFlow model"**
```bash
# Model might be corrupted or wrong format
# Test locally:
python -c "import tensorflow as tf; tf.keras.models.load_model('backend/models/emotion_model.h5')"
```

- [ ] Model loads successfully

### If Results Look Wrong

**Issue: All emotions are the same**
- [ ] Check model is actually running (add prints to app.py)
- [ ] Verify feature extraction works
- [ ] Test model separately with dummy input

**Issue: Confidence scores are low**
- [ ] Model might not be well-trained
- [ ] Check input features match training
- [ ] Verify feature extraction preprocessing

**Issue: Processing takes too long**
- [ ] Model might be too large
- [ ] Feature extraction might be slow
- [ ] Add GPU support: `pip install tensorflow-gpu`

- [ ] All results look reasonable

## 📊 Phase 6: Optimization (Optional)

### Performance Tuning

- [ ] Model loads in < 5 seconds
- [ ] Analysis completes in 30-60 seconds
- [ ] Can process multiple files in parallel

### Database Integration (Optional)

- [ ] Add PostgreSQL/MongoDB to store results
- [ ] Track analysis history
- [ ] Generate reports

### Deployment Preparation (Optional)

- [ ] Prepare deployment environment
- [ ] Set up production server (AWS/GCP/Heroku)
- [ ] Configure domain and SSL
- [ ] Set up monitoring and logging

## 🎉 Phase 7: Success!

- [ ] Backend running on `http://localhost:5000`
- [ ] Frontend running on `http://localhost:3000`
- [ ] Can upload .mat files
- [ ] Get 24 trial results from your model
- [ ] Can click trials to see detailed analysis
- [ ] No errors in browser console or terminal

**You're ready to use BrainAnalyze!** 🚀

## 📚 Next Reading

1. **More Details**: `PROJECT_SUMMARY.md`
2. **Backend Deep Dive**: `backend/SETUP.md`
3. **API Reference**: `backend/API.md`
4. **Integration Guide**: `BACKEND_INTEGRATION.md`

## 🆘 Need Help?

### Check These Files

1. **Backend issues**: `backend/README.md` or `backend/SETUP.md`
2. **API errors**: `backend/API.md`
3. **Connection problems**: `BACKEND_INTEGRATION.md`
4. **Overall structure**: `PROJECT_SUMMARY.md`

### Common Issues

| Problem | Solution |
|---------|----------|
| Backend won't start | Check Python version and dependencies |
| Model not loading | Verify file at `backend/models/emotion_model.h5` |
| Frontend can't connect | Make sure backend is running on port 5000 |
| File upload fails | Check file format (.mat) and size (<50MB) |
| Results look wrong | Verify model input/output shapes |

## ✨ That's It!

Your BrainAnalyze system is now set up and ready to use. The entire pipeline is ready:

```
.mat files → Backend → Your Model → Analysis Results → Frontend Display
```

Good luck! 🧠
