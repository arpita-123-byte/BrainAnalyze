import os
from pathlib import Path

# Base paths
BASE_DIR = Path(__file__).parent
MODELS_DIR = BASE_DIR / "models"
UPLOAD_DIR = BASE_DIR / "uploads"
TEMP_DIR = BASE_DIR / "temp"

# Create directories if they don't exist
MODELS_DIR.mkdir(exist_ok=True)
UPLOAD_DIR.mkdir(exist_ok=True)
TEMP_DIR.mkdir(exist_ok=True)

# Model path - User should place their .h5 model here
MODEL_PATH = MODELS_DIR / "emotion_model.h5"

# API Configuration
API_DEBUG = os.getenv("DEBUG", "False") == "True"
MAX_UPLOAD_SIZE = 50 * 1024 * 1024  # 50MB
ALLOWED_EXTENSIONS = {'mat'}

# SEED-IV Configuration
SEED_IV_CONFIG = {
    'num_channels': 62,  # EEG channels
    'sampling_rate': 200,  # Hz
    'trial_duration': 120,  # seconds
    'num_emotions': 4,  # happy, sad, fear, neutral
    'emotion_classes': ['happy', 'sad', 'fear', 'neutral'],
}

# Feature Configuration
FEATURE_CONFIG = {
    'window_size': 200,  # samples (1 second at 200Hz)
    'stride': 100,  # samples (0.5 second stride for 50% overlap)
    'frequency_bands': {
        'delta': (0.5, 4),
        'theta': (4, 8),
        'alpha': (8, 13),
        'beta': (13, 30),
        'gamma': (30, 50),
    },
    'frequency_bands_hz': [0.5, 4, 8, 13, 30, 50],  # For filtering
}

# Eye features to extract
EYE_FEATURE_NAMES = [
    'blink_rate',
    'fixation_duration',
    'saccade_amplitude',
    'pupil_diameter',
    'eye_openness'
]

# Configuration dictionary for modules
config_dict = {
    'SEED_IV_CONFIG': SEED_IV_CONFIG,
    'FEATURE_CONFIG': FEATURE_CONFIG,
    'EYE_FEATURE_NAMES': EYE_FEATURE_NAMES,
}
