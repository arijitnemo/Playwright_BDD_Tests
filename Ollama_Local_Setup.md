First: Ollama local AI model setup in system:

Install Ollama and Start in machine:
brew install ollama
start: ollama serve

Pull Models in local on another terminal tab:
ollama pull llama3.2 (smaller model)
ollama pull qwen2.5-coder:7b (better bigger model)

Check Ollama running in a new tab:
# Check if the server is responding
curl http://localhost:11434
# See where the ollama binary is installed (Homebrew vs /usr/local/bin)
which ollama
# List all downloaded models
ollama list
# See which model is currently loaded in memory
ollama ps

then perform at root of project:
npm install dotenv --save-dev 

