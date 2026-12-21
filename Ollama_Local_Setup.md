First: Ollama local AI model setup in system:

# Install Ollama and Start in machine:
brew install ollama

# Start Ollama in local
start: ollama serve

# Pull Models in local on another terminal tab:
ollama pull llama3.2 (smaller model), 

ollama pull qwen2.5-coder:7b (better bigger model)

# Check if the server is responding in a new tab in terminal
curl http://localhost:11434
# See where the ollama binary is installed (Homebrew vs /usr/local/bin)
which ollama
# List all downloaded models
ollama list
# See which model is currently loaded in memory
ollama ps

# Then perform at root of project:
npm install dotenv --save-dev 

# Create local .env file with below:
LLM_API_URL=http://localhost:11434/v1/chat/completions
LLM_MODEL=qwen2.5-coder:7b
LLM_API_KEY=ollama

use baseURL from playwright.config.ts

