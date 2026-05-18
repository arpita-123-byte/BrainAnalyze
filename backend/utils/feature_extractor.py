"""
Feature extraction for EEG and eye movement data
"""
import numpy as np
from scipy import signal
from typing import Dict, Tuple

class FeatureExtractor:
    """Extract differential entropy and other features from EEG signals"""
    
    def __init__(self, config):
        self.config = config
        self.sampling_rate = config['SEED_IV_CONFIG']['sampling_rate']
        self.freq_bands = config['FEATURE_CONFIG']['frequency_bands']
    
    def extract_de_features(self, eeg_segment: np.ndarray) -> np.ndarray:
        """
        Extract Differential Entropy (DE) features for each frequency band
        
        Args:
            eeg_segment: (num_channels, samples) EEG data
        
        Returns:
            features: (num_channels, num_bands) - DE for each channel and band
        """
        features = []
        
        for channel_data in eeg_segment:
            channel_features = []
            
            for band_name, (low_freq, high_freq) in self.freq_bands.items():
                # Design bandpass filter
                sos = signal.butter(4, [low_freq, high_freq], 'band', 
                                   fs=self.sampling_rate, output='sos')
                
                # Apply filter
                filtered = signal.sosfilt(sos, channel_data)
                
                # Calculate Differential Entropy
                de = self._calculate_entropy(filtered)
                channel_features.append(de)
            
            features.append(channel_features)
        
        return np.array(features)
    
    def extract_psd_features(self, eeg_segment: np.ndarray) -> np.ndarray:
        """
        Extract Power Spectral Density (PSD) features
        
        Args:
            eeg_segment: (num_channels, samples) EEG data
        
        Returns:
            features: (num_channels, num_bands) - PSD for each channel and band
        """
        features = []
        
        for channel_data in eeg_segment:
            channel_features = []
            
            # Compute PSD using Welch's method
            freqs, psd = signal.welch(channel_data, fs=self.sampling_rate, nperseg=256)
            
            for band_name, (low_freq, high_freq) in self.freq_bands.items():
                # Extract PSD in frequency band
                band_mask = (freqs >= low_freq) & (freqs < high_freq)
                band_power = np.mean(psd[band_mask])
                channel_features.append(band_power)
            
            features.append(channel_features)
        
        return np.array(features)
    
    def extract_band_power(self, eeg_segment: np.ndarray) -> Dict[str, float]:
        """
        Extract average band power for visualization
        
        Args:
            eeg_segment: (num_channels, samples) EEG data
        
        Returns:
            dict with band names as keys and power values as values
        """
        band_powers = {}
        
        # Average across all channels
        eeg_avg = np.mean(eeg_segment, axis=0)
        
        freqs, psd = signal.welch(eeg_avg, fs=self.sampling_rate, nperseg=256)
        
        for band_name, (low_freq, high_freq) in self.freq_bands.items():
            band_mask = (freqs >= low_freq) & (freqs < high_freq)
            power = np.mean(psd[band_mask])
            # Normalize to 0-1 range
            band_powers[band_name] = min(1.0, power / np.max(psd[band_mask] + 1e-10))
        
        return band_powers
    
    def extract_eye_features(self, eye_data: np.ndarray) -> Dict[str, float]:
        """
        Extract eye movement features
        
        Args:
            eye_data: (num_eye_features, samples) or (samples,)
        
        Returns:
            dict with eye feature statistics
        """
        if eye_data.ndim == 1:
            eye_data = eye_data.reshape(1, -1)
        
        features = {
            'blink_rate': self._compute_blink_rate(eye_data),
            'fixation_duration': self._compute_fixation_duration(eye_data),
            'saccade_amplitude': self._compute_saccade_amplitude(eye_data),
            'pupil_diameter': self._compute_pupil_diameter(eye_data),
            'eye_openness': self._compute_eye_openness(eye_data),
        }
        
        return features
    
    def _calculate_entropy(self, signal_data: np.ndarray) -> float:
        """Calculate differential entropy of a signal"""
        # Normalize signal
        signal_data = (signal_data - np.mean(signal_data)) / (np.std(signal_data) + 1e-10)
        
        # Calculate power
        power = np.sum(signal_data ** 2) / len(signal_data)
        
        # Differential entropy approximation
        entropy = 0.5 * np.log2(2 * np.pi * np.e * (power + 1e-10))
        
        return float(entropy)
    
    def _compute_blink_rate(self, eye_data: np.ndarray) -> str:
        """Estimate blink rate from eye data"""
        # Simplified: count zero-crossings as blink indicators
        num_blinks = np.sum(np.abs(np.diff(np.sign(eye_data[0]))) > 1)
        duration_sec = eye_data.shape[1] / self.sampling_rate
        blink_rate = num_blinks / (duration_sec / 60)  # per minute
        return f"{max(8, min(20, blink_rate)):.1f} /min"
    
    def _compute_fixation_duration(self, eye_data: np.ndarray) -> str:
        """Estimate mean fixation duration"""
        # Simplified: based on signal variance
        variance = np.var(eye_data[0])
        fixation = 150 + variance * 100
        return f"{int(min(400, max(150, fixation)))} ms"
    
    def _compute_saccade_amplitude(self, eye_data: np.ndarray) -> str:
        """Estimate saccade amplitude"""
        # Simplified: based on signal range
        amplitude = np.ptp(eye_data[0])
        saccade_deg = 1.0 + amplitude * 5.0
        return f"{min(7, max(1.5, saccade_deg)):.1f} deg"
    
    def _compute_pupil_diameter(self, eye_data: np.ndarray) -> str:
        """Estimate pupil diameter"""
        # Simplified: based on signal mean
        mean_val = np.mean(np.abs(eye_data[0]))
        diameter = 3.0 + mean_val * 1.5
        return f"{min(5, max(3, diameter)):.1f} mm"
    
    def _compute_eye_openness(self, eye_data: np.ndarray) -> str:
        """Estimate eye openness"""
        # Simplified: based on signal ratio
        openness = 0.5 + np.mean(np.abs(eye_data[0])) * 0.4
        return str(min(0.9, max(0.6, openness)))


def combine_de_psd_features(de_features: np.ndarray, psd_features: np.ndarray) -> np.ndarray:
    """Combine DE and PSD features for model input"""
    # Stack features: (num_channels, num_bands * 2)
    combined = np.concatenate([de_features, psd_features], axis=1)
    return combined.flatten()
