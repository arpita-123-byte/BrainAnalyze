#!/bin/bash

# BrainAnalyze Backend Startup Script

echo "================================"
echo "🧠 BrainAnalyze Backend"
echo "================================"

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python -m venv venv
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Install/update dependencies
echo "Installing dependencies..."
pip install -r requirements.txt --quiet

# Check if model exists
if [ ! -f "models/emotion_model.h5" ]; then
    echo ""
    echo "⚠️  WARNING: Model not found!"
    echo "Please place your .h5 model at: backend/models/emotion_model.h5"
    echo ""
fi

# Run Flask app
echo "Starting Flask API on http://localhost:5000"
echo "Press Ctrl+C to stop"
echo "================================"
python app.py
