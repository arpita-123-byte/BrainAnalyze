@echo off
REM BrainAnalyze Backend Startup Script for Windows

echo ================================
echo. 
echo BrainAnalyze Backend
echo.
echo ================================

REM Check if virtual environment exists
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Install/update dependencies
echo Installing dependencies...
pip install -r requirements.txt --quiet

REM Check if model exists
if not exist "models\emotion_model.h5" (
    echo.
    echo WARNING: Model not found!
    echo Please place your .h5 model at: backend\models\emotion_model.h5
    echo.
)

REM Run Flask app
echo Starting Flask API on http://localhost:5000
echo Press Ctrl+C to stop
echo ================================
python app.py

pause
