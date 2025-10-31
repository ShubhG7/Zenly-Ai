# 🤖 Gemini API Setup Guide

## Step 1: Get Your Gemini API Key

1. **Go to Google AI Studio**: https://makersuite.google.com/app/apikey
2. **Sign in** with your Google account
3. **Create API key** - Click the "Create API Key" button
4. **Copy the key** - It will look like: `AIzaSyC...` (long string)

## Step 2: Add to Backend Configuration

### Option A: Add to .env file (Recommended)

```bash
cd backend
```

Edit the `.env` file and update this line:

```bash
GEMINI_API_KEY="paste-your-actual-api-key-here"
```

For example:
```bash
GEMINI_API_KEY="AIzaSyC123456789..."
```

### Option B: Quick Add Command

```bash
cd backend
echo '\nGEMINI_API_KEY="your-api-key-here"' >> .env
```

Then manually edit `.env` to replace `your-api-key-here` with your actual key.

## Step 3: Restart the Backend

After adding your API key:

```bash
# Stop the current backend (Ctrl+C in that terminal)
# Then restart it:
npm start
```

## Step 4: Test It!

1. Open the app in browser
2. Go to Chat tab
3. Send a message like "Kaise ho?"
4. You should get a Hinglish reply from Zen! 🎉

## 🔍 Troubleshooting

### "API key not valid" error
- Make sure you copied the entire key
- No extra spaces or quotes in `.env`
- Restart backend after adding key

### "Quota exceeded" error
- Gemini has a free tier with limits
- Check Google Cloud Console for quota
- Wait a bit and try again

### Still not working?
Check the backend terminal for error messages.
The key should be in the format: `AIzaSy...` (starts with AIza)

## 📊 Gemini API Limits (Free Tier)

- **Rate limit**: 60 requests per minute
- **Daily quota**: 1,500 requests/day
- For MVP testing, this is plenty!

---

## ✅ Ready to Go!

Once you've added your API key to `backend/.env`, the chat feature will work!

**Need help?** Check `backend/src/utils/gemini.js` to see the implementation.

