# 🔑 Add Your Gemini API Key

## Quick Instructions

You need to add your Gemini API key to the backend. Here's how:

### Step 1: Get Your API Key

1. Go to: https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. Copy the key (looks like: `AIzaSyC...`)

### Step 2: Add to Backend

**In terminal, run:**
```bash
cd /Users/shubhgupta/zenly-ai/backend
nano .env
```

**Or use any text editor to edit:**
```
/Users/shubhgupta/zenly-ai/backend/.env
```

**Find this line:**
```bash
GEMINI_API_KEY="your-gemini-api-key"
```

**Replace with your actual key:**
```bash
GEMINI_API_KEY="AIzaSyC_your_actual_key_here"
```

**Save the file** (Ctrl+O, Enter, Ctrl+X in nano)

### Step 3: Restart Backend

```bash
# Kill current backend
pkill -f "node src/index.js"

# Restart it
cd /Users/shubhgupta/zenly-ai/backend
npm start
```

### Step 4: Test Chat!

1. Refresh your browser
2. Go to Chat tab
3. Send "Kaise ho?"
4. Get Zen's response! 🎉

---

**Once you add the key, tell me and I'll restart the backend for you!**

Or just paste your API key here and I'll add it for you.

