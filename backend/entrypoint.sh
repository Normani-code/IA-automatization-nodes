#!/bin/sh

# Check if model exists, if not download it
if [ ! -f "models/gemma-3-4b-it-Q2_K.gguf" ]; then
    echo "Gemma model not found. Downloading model..."
    python download_model.py
else
    echo "Gemma model found, skipping download."
fi

# Start uvicorn
exec uvicorn main:app --host 0.0.0.0 --port 8000
