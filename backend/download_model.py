import os
import sys
import time
import urllib.request

MODEL_URL = "https://huggingface.co/unsloth/gemma-3-4b-it-GGUF/resolve/main/gemma-3-4b-it-Q2_K.gguf"
MODEL_DIR = os.path.join(os.path.dirname(__file__), "models")
MODEL_PATH = os.path.join(MODEL_DIR, "gemma-3-4b-it-Q2_K.gguf")

def report_progress(block_num, block_size, total_size):
    global start_time
    if block_num == 0:
        start_time = time.time()
        return
    
    downloaded = block_num * block_size
    percent = min(100, (downloaded * 100) / total_size)
    
    elapsed = time.time() - start_time
    speed = downloaded / (elapsed * 1024 * 1024) if elapsed > 0 else 0
    
    # Print progress inline
    sys.stdout.write(
        f"\rDownloading: {percent:.2f}% | "
        f"{downloaded / (1024 * 1024):.1f}/{total_size / (1024 * 1024):.1f} MB | "
        f"Speed: {speed:.2f} MB/s | "
        f"Time elapsed: {elapsed:.1f}s"
    )
    sys.stdout.flush()

def main():
    if not os.path.exists(MODEL_DIR):
        os.makedirs(MODEL_DIR)
        print(f"Created models directory: {MODEL_DIR}")
        
    print(f"Starting download of Gemma 3 4B (Q2_K GGUF) from:")
    print(MODEL_URL)
    print(f"Destination: {MODEL_PATH}\n")
    
    try:
        urllib.request.urlretrieve(MODEL_URL, MODEL_PATH, reporthook=report_progress)
        print("\n\nDownload completed successfully!")
    except Exception as e:
        print(f"\nError downloading the model: {e}")
        sys.exit(1)

if __name__ == "__main__":
    start_time = time.time()
    main()
