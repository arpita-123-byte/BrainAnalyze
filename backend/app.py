"""
Flask API for BrainAnalyze emotion detection backend
Handles .mat file uploads, feature extraction, and model inference
"""
import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
from werkzeug.utils import secure_filename
from pathlib import Path

from config import (
    API_DEBUG, MAX_UPLOAD_SIZE, ALLOWED_EXTENSIONS, 
    MODEL_PATH, UPLOAD_DIR, TEMP_DIR, config_dict
)
from utils.mat_processor import MATProcessor, allowed_file
from utils.feature_extractor import FeatureExtractor, combine_de_psd_features
from utils.model_inference import ModelInference, aggregate_predictions

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Configure upload folder
app.config['UPLOAD_FOLDER'] = str(UPLOAD_DIR)
app.config['MAX_CONTENT_LENGTH'] = MAX_UPLOAD_SIZE

# Initialize components
mat_processor = MATProcessor(config_dict)
feature_extractor = FeatureExtractor(config_dict)
model_inference = ModelInference(str(MODEL_PATH), config_dict)


@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model_inference.is_ready(),
        'model_path': str(MODEL_PATH)
    }), 200


@app.route('/analyze', methods=['POST'])
def analyze_eeg():
    """
    Main analysis endpoint
    
    Expected request:
    - multipart/form-data with 'eeg_file' and 'eye_file' fields
    
    Returns:
    - JSON with 24 trial predictions and analysis results
    """
    try:
        # Check if files are present
        if 'eeg_file' not in request.files:
            return jsonify({'error': 'Missing EEG file'}), 400
        
        eeg_file = request.files['eeg_file']
        eye_file = request.files.get('eye_file')
        
        if eeg_file.filename == '':
            return jsonify({'error': 'No selected file'}), 400
        
        # Validate file extensions
        if not allowed_file(eeg_file.filename, ALLOWED_EXTENSIONS):
            return jsonify({'error': 'Invalid file type. Expected .mat'}), 400
        
        # Save uploaded files
        eeg_filename = secure_filename(eeg_file.filename)
        eeg_path = os.path.join(app.config['UPLOAD_FOLDER'], eeg_filename)
        eeg_file.save(eeg_path)
        
        eye_path = None
        if eye_file and eye_file.filename:
            eye_filename = secure_filename(eye_file.filename)
            eye_path = os.path.join(app.config['UPLOAD_FOLDER'], eye_filename)
            eye_file.save(eye_path)
        
        # Load and process data
        print(f"[v0] Loading EEG file: {eeg_filename}")
        eeg_data_dict = mat_processor.load_mat_file(eeg_path)
        eeg_data = eeg_data_dict['eeg']
        
        eye_data = None
        if eye_path:
            print(f"[v0] Loading eye file: {eye_filename}")
            eye_data_dict = mat_processor.load_mat_file(eye_path)
            eye_data = eye_data_dict['eeg']
        
        # Split into trials
        print(f"[v0] Splitting data into trials...")
        eeg_trials, eye_trials = mat_processor.split_into_trials(eeg_data, eye_data)
        print(f"[v0] Number of trials: {len(eeg_trials)}")
        
        # Process each trial
        trial_results = []
        window_size = config_dict['FEATURE_CONFIG']['window_size']
        stride = config_dict['FEATURE_CONFIG']['stride']
        
        for trial_idx, eeg_trial in enumerate(eeg_trials):
            print(f"[v0] Processing trial {trial_idx + 1}/{len(eeg_trials)}...")
            
            # Extract windows from trial
            windows = mat_processor.extract_segments(eeg_trial, window_size, stride)
            
            # Extract features and get predictions for each window
            window_predictions = []
            for window in windows:
                # Extract features
                de_features = feature_extractor.extract_de_features(window.reshape(-1, window_size) if window.ndim == 1 else window)
                psd_features = feature_extractor.extract_psd_features(window.reshape(-1, window_size) if window.ndim == 1 else window)
                combined_features = combine_de_psd_features(de_features, psd_features)
                
                # Predict emotion
                pred = model_inference.predict_single_trial(combined_features)
                window_predictions.append(pred)
            
            # Aggregate window predictions to trial level
            trial_emotions = [p['emotion'] for p in window_predictions]
            emotion_counts = {}
            for e in trial_emotions:
                emotion_counts[e] = emotion_counts.get(e, 0) + 1
            
            dominant_emotion = max(emotion_counts, key=emotion_counts.get)
            avg_confidence = int(np.mean([p['confidence'] for p in window_predictions]))
            
            # Extract eye features for this trial if available
            eye_features = {}
            if eye_data is not None and trial_idx < len(eye_trials):
                eye_features = feature_extractor.extract_eye_features(eye_trials[trial_idx])
            
            # Extract band power for visualization
            band_power = feature_extractor.extract_band_power(eeg_trial)
            
            trial_result = {
                'trialId': trial_idx + 1,
                'emotion': dominant_emotion,
                'confidence': avg_confidence,
                'windows': len(windows),
                'bandPower': band_power,
                'eyeFeatures': eye_features,
                'windowPredictions': window_predictions[:5]  # Return first 5 for reference
            }
            
            trial_results.append(trial_result)
        
        # Cleanup uploaded files
        os.remove(eeg_path)
        if eye_path:
            os.remove(eye_path)
        
        # Calculate summary statistics
        all_emotions = [t['emotion'] for t in trial_results]
        emotion_distribution = {}
        for emotion in config_dict['SEED_IV_CONFIG']['emotion_classes']:
            emotion_distribution[emotion] = all_emotions.count(emotion)
        
        avg_confidence = int(np.mean([t['confidence'] for t in trial_results]))
        
        print(f"[v0] Analysis complete. Emotion distribution: {emotion_distribution}")
        
        return jsonify({
            'success': True,
            'trials': trial_results,
            'summary': {
                'totalTrials': len(trial_results),
                'emotionDistribution': emotion_distribution,
                'avgConfidence': avg_confidence,
                'modelName': 'emotion_model.h5'
            }
        }), 200
    
    except Exception as e:
        print(f"[v0] Error during analysis: {str(e)}")
        return jsonify({'error': str(e)}), 500


@app.route('/model-info', methods=['GET'])
def model_info():
    """Get information about the loaded model"""
    info = {
        'model_loaded': model_inference.is_ready(),
        'model_path': str(MODEL_PATH),
        'emotion_classes': config_dict['SEED_IV_CONFIG']['emotion_classes'],
        'num_channels': config_dict['SEED_IV_CONFIG']['num_channels'],
    }
    
    if model_inference.is_ready():
        info['input_shape'] = str(model_inference.model.input_shape)
        info['output_shape'] = str(model_inference.model.output_shape)
    
    return jsonify(info), 200


@app.errorhandler(413)
def request_entity_too_large(error):
    """Handle file too large error"""
    return jsonify({'error': 'File too large. Maximum size is 50MB'}), 413


@app.errorhandler(500)
def internal_error(error):
    """Handle internal server errors"""
    return jsonify({'error': 'Internal server error'}), 500


if __name__ == '__main__':
    print("=" * 60)
    print("🧠 BrainAnalyze Backend - EEG Emotion Detection")
    print("=" * 60)
    print(f"Model path: {MODEL_PATH}")
    # print(f"Model loaded: {model_inference.is_ready()}")
    print(f"Upload folder: {UPLOAD_DIR}")
    print("=" * 60)
    
    # Run Flask app
    debug = os.getenv('FLASK_DEBUG', 'False') == 'True'
    app.run(host='0.0.0.0', port=5000, debug=debug)
