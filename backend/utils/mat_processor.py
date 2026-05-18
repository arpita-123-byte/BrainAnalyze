"""
Utilities for processing SEED-IV .mat files
"""
import numpy as np
from scipy import io
import os
from pathlib import Path
from typing import Tuple, Dict, Any

class MATProcessor:
    """Process SEED-IV .mat files and extract EEG and eye movement data"""
    
    def __init__(self, config):
        self.config = config
        self.num_channels = config['SEED_IV_CONFIG']['num_channels']
        self.sampling_rate = config['SEED_IV_CONFIG']['sampling_rate']
        self.trial_duration = config['SEED_IV_CONFIG']['trial_duration']
    
    def load_mat_file(self, file_path: str) -> Dict[str, np.ndarray]:
        """
        Load SEED-IV .mat file
        
        Expected structure in .mat file:
        - EEG data: (num_channels, num_samples) or (num_samples, num_channels)
        - Eye data: (num_eye_features, num_samples) or (num_samples, num_eye_features)
        
        Returns:
            dict with 'eeg' and 'eye' keys containing numpy arrays
        """
        try:
            mat_data = io.loadmat(file_path)
            
            # Remove MATLAB metadata
            mat_data = {k: v for k, v in mat_data.items() if not k.startswith('__')}
            
            # Extract EEG data (look for common naming conventions)
            eeg_data = None
            eye_data = None
            
            # Try to find EEG data
            for key in ['eeg', 'EEG', 'data', 'eeg_data', 'raw_data']:
                if key in mat_data:
                    eeg_data = mat_data[key]
                    break
            
            # Try to find eye data
            for key in ['eye', 'EYE', 'eye_data', 'eye_movement']:
                if key in mat_data:
                    eye_data = mat_data[key]
                    break
            
            # If not found, use first large array as EEG, second as eye
            if eeg_data is None:
                arrays = [(k, v) for k, v in mat_data.items() if isinstance(v, np.ndarray) and v.ndim == 2]
                arrays.sort(key=lambda x: x[1].size, reverse=True)
                if len(arrays) > 0:
                    eeg_data = arrays[0][1]
                if len(arrays) > 1:
                    eye_data = arrays[1][1]
            
            # Ensure correct shape (channels, samples)
            if eeg_data is not None:
                eeg_data = self._ensure_shape(eeg_data, self.num_channels)
            
            return {
                'eeg': eeg_data,
                'eye': eye_data,
                'raw_data': mat_data
            }
        
        except Exception as e:
            raise ValueError(f"Error loading .mat file: {str(e)}")
    
    def _ensure_shape(self, data: np.ndarray, expected_channels: int) -> np.ndarray:
        """Ensure data has shape (channels, samples)"""
        if data.shape[0] != expected_channels and data.shape[1] == expected_channels:
            data = data.T
        return data
    
    def extract_segments(self, data: np.ndarray, window_size: int, stride: int) -> np.ndarray:
        """
        Extract overlapping segments from signal
        
        Args:
            data: (channels, samples) or (samples,)
            window_size: samples per window
            stride: overlap stride in samples
        
        Returns:
            segments: (num_segments, channels, window_size) or (num_segments, window_size)
        """
        if data.ndim == 1:
            # Single channel
            num_windows = (len(data) - window_size) // stride + 1
            segments = np.array([data[i*stride:i*stride+window_size] for i in range(num_windows)])
        else:
            # Multi-channel
            num_samples = data.shape[1]
            num_windows = (num_samples - window_size) // stride + 1
            segments = np.array([data[:, i*stride:i*stride+window_size] for i in range(num_windows)])
        
        return segments
    
    def get_num_trials(self, total_samples: int) -> int:
        """Calculate number of trials based on sampling rate and duration"""
        samples_per_trial = self.sampling_rate * self.trial_duration
        return total_samples // samples_per_trial
    
    def split_into_trials(self, eeg_data: np.ndarray, eye_data: np.ndarray = None) -> Tuple[list, list]:
        """
        Split continuous recording into individual trials
        
        Returns:
            (eeg_trials, eye_trials) - lists of trial data
        """
        samples_per_trial = self.sampling_rate * self.trial_duration
        num_trials = eeg_data.shape[1] // samples_per_trial
        
        eeg_trials = []
        eye_trials = []
        
        for i in range(num_trials):
            start = i * samples_per_trial
            end = (i + 1) * samples_per_trial
            eeg_trials.append(eeg_data[:, start:end])
            
            if eye_data is not None:
                eye_trials.append(eye_data[:, start:end] if eye_data.ndim > 1 else eye_data[start:end])
        
        return eeg_trials, eye_trials


def allowed_file(filename: str, allowed_extensions: set) -> bool:
    """Check if file extension is allowed"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in allowed_extensions
