# Zenly AI - Setup Guide

This guide will help you set up Zenly AI with all the required credentials and configurations.

## Prerequisites Checklist

Before you begin, make sure you have:

- ✅ Node.js 18+ installed
- ✅ PostgreSQL database (local or cloud-hosted)
- ✅ Firebase project created
- ✅ Google Gemini API key
- ✅ Code editor (VS Code recommended)

## Step 1: Database Setup

### Option A: Local PostgreSQL

1. Install PostgreSQL on your machine
2. Create a new database:
   ```sql
   CREATE DATABASE zenly_ai;
   ```

### Option B: Cloud PostgreSQL (Recommended for production)

Use services like:
- Supabase (free tier available)
- Neon
- Railway
- AWS RDS

Get your connection string ready.

## Step 2: Backend Configuration

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```bash
   cp env.example .env
   ```

4. **Update `.env` with your credentials:**
   ```env
   # Replace with your PostgreSQL connection string
   DATABASE_URL="postgresql://username:password@localhost:5432/zenly_ai"
   
   # Generate a secure random string for JWT
   JWT_SECRET="generate-a-random-secure-string-here"
   
   # Get from Google AI Studio
   GEMINI_API_KEY="your-gemini-api-key"
   
   PORT=3000
   ```

5. **Set up the database:**
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

6. **Start the backend:**
   ```bash
   npm run dev
   ```

   You should see: `🚀 Zenly AI backend running on port 3000`

## Step 3: Google Gemini API Setup

1. **Go to Google AI Studio:**
   - Visit: https://makersuite.google.com/app/apikey

2. **Sign in with your Google account**

3. **Create a new API key:**
   - Click "Create API Key"
   - Select or create a Google Cloud Project
   - Copy your API key

4. **Add the key to backend `.env`:**
   ```env
   GEMINI_API_KEY="your-copied-api-key-here"
   ```

## Step 4: Firebase Setup

1. **Create a Firebase Project:**
   - Visit: https://console.firebase.google.com/
   - Click "Add project"
   - Enter project name: "Zenly AI"
   - Enable Google Analytics (optional)

2. **Enable Authentication:**
   - Go to "Authentication" → "Sign-in method"
   - Enable "Google" provider
   - Add your OAuth credentials

3. **Get Firebase Config:**
   - Go to "Project Settings" → "General"
   - Scroll down to "Your apps"
   - Click "Web" icon to add web app
   - Copy the Firebase config

4. **For iOS/Android:**
   - Add iOS app and configure
   - Add Android app and configure
   - Download `GoogleService-Info.plist` (iOS) and `google-services.json` (Android)

## Step 5: Frontend Configuration

1. **Navigate to root directory:**
   ```bash
   cd ..
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Update Firebase configuration:**
   - Open `src/services/firebase.ts`
   - Replace the placeholder values with your Firebase config:
   
   ```typescript
   const firebaseConfig = {
     apiKey: "AIza...", // Your API key
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abc...",
   };
   ```

4. **Update Google OAuth Client IDs:**
   - In `src/services/firebase.ts`, update:
   ```typescript
   iosClientId: "your-ios-client-id.apps.googleusercontent.com",
   androidClientId: "your-android-client-id.apps.googleusercontent.com",
   webClientId: "your-web-client-id.apps.googleusercontent.com",
   ```
   
   These can be found in Firebase Console → Authentication → Sign-in method → Google → Web SDK configuration

5. **Update API URL (if needed):**
   - Open `src/services/api.ts`
   - Change `API_BASE_URL` if your backend is not running on `localhost:3000`

## Step 6: Test the Setup

1. **Start the backend:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Start the frontend (in a new terminal):**
   ```bash
   npm start
   ```

3. **Run on your device:**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app

4. **Test features:**
   - Sign up/Sign in
   - Send a message to Zen
   - Log your mood
   - Start a focus session
   - Check your profile

## Troubleshooting

### Backend Issues

**Problem:** Database connection error
- Check PostgreSQL is running
- Verify `DATABASE_URL` is correct
- Run `npx prisma generate` again

**Problem:** Gemini API error
- Verify API key is correct
- Check API quota in Google Cloud Console
- Ensure billing is enabled (free tier available)

### Frontend Issues

**Problem:** Firebase initialization error
- Check Firebase config values
- Verify Authentication is enabled
- Ensure correct project ID

**Problem:** CORS error
- Backend allows all origins by default in dev
- Check `backend/src/index.js` CORS settings

**Problem:** Icons not showing
- Run `npm install` again
- Check icon mappings in `components/ui/icon-symbol.tsx`

### Database Issues

**Problem:** Prisma generate fails
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Run `npx prisma generate`

**Problem:** Migration fails
- Check database connection
- Verify schema syntax
- Reset database: `npx prisma migrate reset`

## Next Steps

Once everything is set up:

1. ✅ Customize the app branding
2. ✅ Update colors and themes
3. ✅ Add more Gemini prompts for better responses
4. ✅ Deploy backend to Cloud Run / Railway / Heroku
5. ✅ Deploy frontend to Expo EAS

## Support

If you encounter issues:
1. Check the error logs in terminal
2. Check Firebase Console for auth issues
3. Check Google Cloud Console for API issues
4. Open an issue on GitHub

## Environment Variables Summary

### Backend (.env)
```env
DATABASE_URL=
JWT_SECRET=
GEMINI_API_KEY=
PORT=3000
```

### Frontend (in code)
```typescript
firebaseConfig
iosClientId
androidClientId
webClientId
```

---

Happy coding! 🚀

