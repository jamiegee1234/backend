# AI Voice Synthesis Setup & Testing Guide

## 🚀 Quick Start Setup

### Prerequisites
- **Operating System**: Windows 10/11, macOS 10.15+, or Ubuntu 18.04+
- **Python**: 3.7+ (recommended: 3.9+)
- **GPU**: NVIDIA GPU with 4GB+ VRAM (recommended: 8GB+)
- **RAM**: 8GB+ (recommended: 16GB+)
- **Storage**: 20GB+ free space

### System Requirements Check
```bash
# Check Python version
python --version

# Check GPU availability (Windows)
nvidia-smi

# Check GPU availability (Linux/macOS)
nvidia-smi || echo "No NVIDIA GPU detected"

# Check available memory
# Windows: Task Manager > Performance
# Linux/macOS: free -h
```

---

## 🐍 Python Environment Setup

### 1. Create Virtual Environment
```bash
# Create new virtual environment
python -m venv ai_voice_env

# Activate environment (Windows)
ai_voice_env\Scripts\activate

# Activate environment (Linux/macOS)
source ai_voice_env/bin/activate

# Verify activation
which python  # Should point to your virtual environment
```

### 2. Install Base Dependencies
```bash
# Upgrade pip
pip install --upgrade pip

# Install PyTorch (with CUDA support if available)
pip install torch torchaudio --index-url https://download.pytorch.org/whl/cu118

# Install common dependencies
pip install numpy scipy librosa soundfile matplotlib
```

---

## 🎙️ Tool Installation

### 1. Coqui TTS (Recommended First Choice)

#### Basic Installation
```bash
# Install Coqui TTS
pip install TTS

# Verify installation
python -c "from TTS.api import TTS; print('Coqui TTS installed successfully!')"
```

#### Test Installation
```python
# test_coqui.py
from TTS.api import TTS
import torch

def test_coqui_installation():
    try:
        # List available models
        print("Available models:")
        models = TTS().list_models()
        for i, model in enumerate(models[:5]):  # Show first 5
            print(f"{i+1}. {model}")
        
        # Test basic TTS (without voice cloning)
        print("\nTesting basic TTS...")
        tts = TTS(model_name="tts_models/en/ljspeech/tacotron2-DDC")
        
        # Generate simple speech
        wav = tts.tts("Hello, this is a test of Coqui TTS!")
        print(f"Generated audio length: {len(wav)} samples")
        print("✅ Coqui TTS installation successful!")
        
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    test_coqui_installation()
```

#### Run Test
```bash
python test_coqui.py
```

---

### 2. Tortoise TTS (High Quality Option)

#### Installation
```bash
# Install Tortoise TTS
pip install tortoise-tts

# Install additional dependencies
pip install transformers accelerate

# Verify installation
python -c "from tortoise.api import TextToSpeech; print('Tortoise TTS installed successfully!')"
```

#### Test Installation
```python
# test_tortoise.py
from tortoise.api import TextToSpeech
import torch

def test_tortoise_installation():
    try:
        print("Initializing Tortoise TTS...")
        tts = TextToSpeech()
        print("✅ Tortoise TTS initialization successful!")
        
        # Note: Full testing requires voice samples
        print("Note: Full voice cloning test requires voice samples")
        
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    test_tortoise_installation()
```

---

### 3. ESPnet-TTS (Research Option)

#### Installation
```bash
# Install ESPnet
pip install espnet espnet_model_zoo espnet_tts_frontend

# Verify installation
python -c "import espnet; print('ESPnet installed successfully!')"
```

#### Test Installation
```python
# test_espnet.py
def test_espnet_installation():
    try:
        import espnet
        print("✅ ESPnet installation successful!")
        print(f"ESPnet version: {espnet.__version__}")
        
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    test_espnet_installation()
```

---

## 🧪 Voice Cloning Testing

### 1. Prepare Test Voice Samples

#### Sample Requirements
- **Format**: WAV, MP3, or FLAC
- **Duration**: 5-30 seconds (clean speech)
- **Quality**: Clear audio, minimal background noise
- **Content**: Natural speech, various emotions/contexts

#### Sample Preparation Script
```python
# prepare_samples.py
import librosa
import soundfile as sf
import os

def prepare_voice_sample(input_path, output_path, target_sr=22050):
    """Prepare voice sample for TTS training"""
    try:
        # Load audio
        y, sr = librosa.load(input_path, sr=target_sr)
        
        # Normalize audio
        y = librosa.util.normalize(y)
        
        # Trim silence
        y, _ = librosa.effects.trim(y, top_db=20)
        
        # Save processed audio
        sf.write(output_path, y, target_sr)
        
        print(f"✅ Processed: {input_path} -> {output_path}")
        print(f"   Duration: {len(y)/target_sr:.2f} seconds")
        
        return True
        
    except Exception as e:
        print(f"❌ Error processing {input_path}: {e}")
        return False

def create_test_samples():
    """Create test samples directory structure"""
    os.makedirs("test_samples", exist_ok=True)
    os.makedirs("test_samples/processed", exist_ok=True)
    
    print("📁 Created test_samples directory")
    print("📝 Place your voice samples in test_samples/")
    print("🔄 Run prepare_voice_sample() on each file")

if __name__ == "__main__":
    create_test_samples()
```

### 2. Test Voice Cloning with Coqui TTS

#### Basic Voice Cloning Test
```python
# test_voice_cloning.py
from TTS.api import TTS
import torch
import os

def test_voice_cloning():
    try:
        # Check for voice cloning models
        print("Available voice cloning models:")
        tts = TTS()
        models = tts.list_models()
        
        cloning_models = [m for m in models if "your_tts" in m.lower()]
        for model in cloning_models:
            print(f"  - {model}")
        
        if not cloning_models:
            print("❌ No voice cloning models found")
            return
        
        # Test with YourTTS model
        model_name = cloning_models[0]
        print(f"\nTesting voice cloning with: {model_name}")
        
        # Initialize TTS
        tts = TTS(model_name=model_name, gpu=torch.cuda.is_available())
        
        # Check for test samples
        sample_dir = "test_samples/processed"
        if not os.path.exists(sample_dir):
            print(f"❌ No test samples found in {sample_dir}")
            print("Run prepare_samples.py first")
            return
        
        # Find first audio file
        audio_files = [f for f in os.listdir(sample_dir) 
                      if f.lower().endswith(('.wav', '.mp3', '.flac'))]
        
        if not audio_files:
            print(f"❌ No audio files found in {sample_dir}")
            return
        
        sample_file = os.path.join(sample_dir, audio_files[0])
        print(f"Using sample: {sample_file}")
        
        # Test voice cloning
        test_text = "Hello, this is a test of voice cloning technology!"
        output_file = "test_output.wav"
        
        print("Generating cloned voice...")
        tts.tts_to_file(
            text=test_text,
            speaker_wav=sample_file,
            language="en",
            file_path=output_file
        )
        
        print(f"✅ Voice cloning successful! Output: {output_file}")
        
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    test_voice_cloning()
```

---

## 📊 Performance Testing

### 1. Speed Benchmarking

#### Benchmark Script
```python
# benchmark_performance.py
import time
import torch
from TTS.api import TTS
import psutil
import os

def benchmark_tts_performance():
    """Benchmark TTS performance"""
    
    # Test texts of different lengths
    test_texts = [
        "Hello world.",
        "This is a medium length sentence for testing.",
        "This is a much longer sentence that contains multiple clauses and should take more time to process, allowing us to better measure the performance characteristics of the TTS system."
    ]
    
    try:
        # Initialize TTS
        print("Initializing TTS...")
        tts = TTS(model_name="tts_models/multilingual/multi-dataset/your_tts", 
                  gpu=torch.cuda.is_available())
        
        # GPU info
        if torch.cuda.is_available():
            print(f"GPU: {torch.cuda.get_device_name()}")
            print(f"GPU Memory: {torch.cuda.get_device_properties(0).total_memory / 1e9:.1f} GB")
        else:
            print("Using CPU")
        
        # System info
        print(f"RAM: {psutil.virtual_memory().total / 1e9:.1f} GB")
        print(f"CPU Cores: {psutil.cpu_count()}")
        
        print("\n" + "="*50)
        print("PERFORMANCE BENCHMARK")
        print("="*50)
        
        # Benchmark each text
        for i, text in enumerate(test_texts, 1):
            print(f"\nTest {i}: {len(text)} characters")
            print(f"Text: '{text}'")
            
            # Measure generation time
            start_time = time.time()
            start_memory = torch.cuda.memory_allocated() if torch.cuda.is_available() else 0
            
            wav = tts.tts(text=text, language="en")
            
            end_time = time.time()
            end_memory = torch.cuda.memory_allocated() if torch.cuda.is_available() else 0
            
            # Calculate metrics
            generation_time = end_time - start_time
            memory_used = (end_memory - start_memory) / 1e6  # MB
            chars_per_second = len(text) / generation_time
            
            print(f"  Generation Time: {generation_time:.2f} seconds")
            print(f"  Characters/Second: {chars_per_second:.1f}")
            print(f"  Memory Used: {memory_used:.1f} MB")
            print(f"  Audio Length: {len(wav)} samples")
        
        print("\n" + "="*50)
        print("BENCHMARK COMPLETE")
        print("="*50)
        
    except Exception as e:
        print(f"❌ Benchmark error: {e}")

if __name__ == "__main__":
    benchmark_tts_performance()
```

### 2. Quality Assessment

#### Audio Quality Test
```python
# test_audio_quality.py
import librosa
import numpy as np
import matplotlib.pyplot as plt
import soundfile as sf

def analyze_audio_quality(audio_file):
    """Analyze audio quality metrics"""
    try:
        # Load audio
        y, sr = librosa.load(audio_file, sr=None)
        
        print(f"Audio Analysis: {audio_file}")
        print(f"Sample Rate: {sr} Hz")
        print(f"Duration: {len(y)/sr:.2f} seconds")
        print(f"Channels: {y.ndim}")
        
        # Basic metrics
        rms = np.sqrt(np.mean(y**2))
        peak = np.max(np.abs(y))
        dynamic_range = 20 * np.log10(peak / rms) if rms > 0 else 0
        
        print(f"RMS Level: {rms:.4f}")
        print(f"Peak Level: {peak:.4f}")
        print(f"Dynamic Range: {dynamic_range:.1f} dB")
        
        # Spectral analysis
        spectral_centroids = librosa.feature.spectral_centroid(y=y, sr=sr)[0]
        spectral_rolloff = librosa.feature.spectral_rolloff(y=y, sr=sr)[0]
        
        print(f"Spectral Centroid: {np.mean(spectral_centroids):.1f} Hz")
        print(f"Spectral Rolloff: {np.mean(spectral_rolloff):.1f} Hz")
        
        # Plot waveform and spectrogram
        plt.figure(figsize=(15, 10))
        
        # Waveform
        plt.subplot(3, 1, 1)
        plt.plot(np.linspace(0, len(y)/sr, len(y)), y)
        plt.title('Waveform')
        plt.xlabel('Time (s)')
        plt.ylabel('Amplitude')
        
        # Spectrogram
        plt.subplot(3, 1, 2)
        D = librosa.amplitude_to_db(np.abs(librosa.stft(y)), ref=np.max)
        librosa.display.specshow(D, y_axis='linear', x_axis='time', sr=sr)
        plt.title('Spectrogram')
        plt.colorbar(format='%+2.0f dB')
        
        # Spectral centroid
        plt.subplot(3, 1, 3)
        plt.plot(librosa.times_like(spectral_centroids), spectral_centroids)
        plt.title('Spectral Centroid')
        plt.xlabel('Time (s)')
        plt.ylabel('Frequency (Hz)')
        
        plt.tight_layout()
        plt.savefig(f"{audio_file}_analysis.png", dpi=150, bbox_inches='tight')
        print(f"📊 Analysis plot saved: {audio_file}_analysis.png")
        
        return True
        
    except Exception as e:
        print(f"❌ Analysis error: {e}")
        return False

def compare_audio_files(file1, file2):
    """Compare two audio files"""
    print(f"Comparing: {file1} vs {file2}")
    
    # Analyze both files
    analyze_audio_quality(file1)
    print("\n" + "-"*30 + "\n")
    analyze_audio_quality(file2)
    
    print("\n📊 Comparison complete! Check the generated plots.")

if __name__ == "__main__":
    # Test with your generated audio
    if os.path.exists("test_output.wav"):
        analyze_audio_quality("test_output.wav")
    else:
        print("No test output found. Run voice cloning test first.")
```

---

## 🔧 Troubleshooting Guide

### Common Issues and Solutions

#### 1. CUDA/GPU Issues
```bash
# Check CUDA installation
nvcc --version

# Check PyTorch CUDA support
python -c "import torch; print(f'CUDA available: {torch.cuda.is_available()}')"

# Reinstall PyTorch with correct CUDA version
pip uninstall torch torchaudio
pip install torch torchaudio --index-url https://download.pytorch.org/whl/cu118
```

#### 2. Memory Issues
```python
# Clear GPU memory
import torch
if torch.cuda.is_available():
    torch.cuda.empty_cache()

# Monitor memory usage
if torch.cuda.is_available():
    print(f"GPU Memory: {torch.cuda.memory_allocated() / 1e9:.2f} GB")
```

#### 3. Audio Format Issues
```python
# Convert audio formats
import librosa
import soundfile as sf

def convert_audio(input_file, output_file, target_sr=22050):
    y, sr = librosa.load(input_file, sr=target_sr)
    sf.write(output_file, y, target_sr)
    print(f"Converted: {input_file} -> {output_file}")
```

#### 4. Model Download Issues
```python
# Force model download
from TTS.api import TTS

# Download specific model
tts = TTS(model_name="tts_models/multilingual/multi-dataset/your_tts", 
           progress_bar=True)

# Check model cache location
import os
print(f"Model cache: {os.path.expanduser('~/.local/share/tts')}")
```

---

## 📋 Testing Checklist

### Pre-Testing Setup
- [ ] Python environment created and activated
- [ ] GPU drivers and CUDA installed (if using GPU)
- [ ] Sufficient disk space available
- [ ] Voice samples prepared and processed

### Basic Installation Tests
- [ ] Coqui TTS installs without errors
- [ ] Tortoise TTS installs without errors
- [ ] ESPnet-TTS installs without errors
- [ ] All dependencies resolve correctly

### Functionality Tests
- [ ] Basic TTS generation works
- [ ] Voice cloning works with sample audio
- [ ] Audio output is generated correctly
- [ ] No critical errors in logs

### Performance Tests
- [ ] Generation speed is acceptable
- [ ] Memory usage is within limits
- [ ] GPU utilization is working (if applicable)
- [ ] Audio quality meets expectations

### Integration Tests
- [ ] API calls work correctly
- [ ] File I/O operations succeed
- [ ] Error handling works as expected
- [ ] Logging and monitoring function properly

---

## 🚀 Next Steps

### After Successful Testing
1. **Choose Primary Tool**: Based on your requirements and test results
2. **Optimize Configuration**: Tune parameters for your use case
3. **Build Integration**: Create your application integration
4. **Scale Testing**: Test with larger datasets and production loads
5. **Deploy**: Move to production environment

### Recommended Learning Path
1. **Start with Coqui TTS**: Easiest to get started
2. **Experiment with Voice Cloning**: Test different voice samples
3. **Explore Advanced Features**: Try different models and parameters
4. **Benchmark Performance**: Measure and optimize for your needs
5. **Integrate with Applications**: Build real-world use cases

---

*This setup guide provides a comprehensive path to get started with AI voice synthesis. Follow the steps sequentially and test each component before moving to the next.*
