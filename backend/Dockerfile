FROM python:3.10-slim

# Install system dependencies for compiling C/C++ code (needed for llama-cpp-python)
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    curl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy requirements and install
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend code
COPY . .

# Expose port
EXPOSE 8000

# Set entrypoint script to optionally download the model before starting
RUN chmod +x entrypoint.sh
ENTRYPOINT ["./entrypoint.sh"]
