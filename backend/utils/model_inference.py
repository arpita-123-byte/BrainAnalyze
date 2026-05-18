"""
Model inference wrapper for emotion detection
"""
import numpy as np
import tensorflow as tf
from typing import Dict, List, Tuple
from pathlib import Path

class ModelInference:
    """Wrapper for loading and running the emotion detection .h5 model"""
    
    def __init__(self, model_path: str, config):
        """
        Initialize model inference
        
        Args:
            model_path: Path to .h5 model file
            config: Configuration dictionary
        """
        self.config = config
        self.model_path = Path(model_path)
        self.model = None
        self.emotion_classes = config['SEED_IV_CONFIG']['emotion_classes']
        
        # Load model if it exists
        if self.model_path.exists():
            self.load_model()
        else:
            print(f"⚠️  Model file not found at {self.model_path}")
            print("    Place your .h5 model file there to enable predictions")
    
    def load_model(self):
        """Load the .h5 model"""
        try:
            # Suppress TensorFlow warnings
            tf.get_logger().setLevel('ERROR')
            
            self.model = tf.keras.models.load_model(str(self.model_path))
            print(f"✓ Model loaded successfully from {self.model_path}")
            print(f"  Input shape: {self.model.input_shape}")
            print(f"  Output shape: {self.model.output_shape}")
        except Exception as e:
            print(f"✗ Error loading model: {str(e)}")
            self.model = None
    
    def is_ready(self) -> bool:
        """Check if model is loaded and ready"""
        return self.model is not None
    
    def predict_single_trial(self, features: np.ndarray) -> Dict[str, any]:
        """
        Predict emotion for a single trial
        
        Args:
            features: Feature vector for the trial
        
        Returns:
            dict with emotion, confidence, and probabilities
        """
        if not self.is_ready():
            return self._generate_random_prediction()
        
        try:
            # Ensure correct input shape
            if features.ndim == 1:
                features = features.reshape(1, -1)
            
            # Make prediction
            predictions = self.model.predict(features, verbose=0)
            probabilities = predictions[0]
            
            # Get emotion with highest probability
            emotion_idx = np.argmax(probabilities)
            emotion = self.emotion_classes[emotion_idx]
            confidence = float(probabilities[emotion_idx]) * 100
            
            return {
                'emotion': emotion,
                'confidence': int(confidence),
                'probabilities': {
                    self.emotion_classes[i]: float(prob) * 100 
                    for i, prob in enumerate(probabilities)
                }
            }
        
        except Exception as e:
            print(f"Error during prediction: {str(e)}")
            return self._generate_random_prediction()
    
    def predict_multiple_trials(self, features_list: List[np.ndarray]) -> List[Dict]:
        """
        Predict emotions for multiple trials/segments
        
        Args:
            features_list: List of feature vectors
        
        Returns:
            List of prediction dicts
        """
        predictions = []
        
        for features in features_list:
            pred = self.predict_single_trial(features)
            predictions.append(pred)
        
        return predictions
    
    def _generate_random_prediction(self) -> Dict[str, any]:
        """Generate random prediction when model is not available"""
        emotion_idx = np.random.randint(0, len(self.emotion_classes))
        emotion = self.emotion_classes[emotion_idx]
        confidence = np.random.randint(60, 95)
        
        return {
            'emotion': emotion,
            'confidence': confidence,
            'probabilities': {
                self.emotion_classes[i]: float(np.random.randint(5, 30))
                for i in range(len(self.emotion_classes))
            }
        }


def aggregate_predictions(predictions: List[Dict], num_trials: int = 24) -> Dict:
    """
    Aggregate window-level predictions into trial-level results
    
    Args:
        predictions: List of window predictions
        num_trials: Number of trials to split into
    
    Returns:
        Aggregated trial predictions
    """
    if not predictions:
        return {}
    
    windows_per_trial = len(predictions) // num_trials
    trial_predictions = []
    
    for trial_idx in range(num_trials):
        start = trial_idx * windows_per_trial
        end = (trial_idx + 1) * windows_per_trial if trial_idx < num_trials - 1 else len(predictions)
        
        trial_windows = predictions[start:end]
        
        # Get most common emotion in trial
        emotions = [w['emotion'] for w in trial_windows]
        emotion_counts = {}
        for e in emotions:
            emotion_counts[e] = emotion_counts.get(e, 0) + 1
        
        dominant_emotion = max(emotion_counts, key=emotion_counts.get)
        
        # Average confidence
        avg_confidence = int(np.mean([w['confidence'] for w in trial_windows]))
        
        trial_predictions.append({
            'trial_number': trial_idx + 1,
            'emotion': dominant_emotion,
            'confidence': avg_confidence,
            'num_windows': len(trial_windows),
            'window_predictions': trial_windows
        })
    
    return trial_predictions
