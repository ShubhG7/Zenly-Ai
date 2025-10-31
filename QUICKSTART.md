# Quick Start Guide ⚡

Get Zenly AI running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- PostgreSQL database (or use [Supabase free tier](https://supabase.com))
- Google Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

## Quick Setup

### 1. Backend Setup (3 minutes)

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
DATABASE_URL="postgresql://username:password@localhost:5432/zenly_ai"
JWT_SECRET="your-secret-key-$(date +%s)"
GEMINI_API_KEY="your-gemini-api-key"
PORT=3000
EOF

# Set up database
npx prisma generate
npx prisma migrate dev --name init

# Start server
npm run dev
```

✅ Backend running at http://localhost:3000

### 2. Frontend Setup (2 minutes)

```bash
cd ..

# Install dependencies
npm install

# Update src/services/firebase.ts with your Firebase config
# Update src/services/api.ts if backend URL is different

# Start Expo
npm start
```

Press `i` for iOS or `a` for Android!

## Test the App

1. **Sign Up**: Create an account with any email
2. **Chat**: Talk to Zen AI about your exam stress
3. **Mood**: Log how you're feeling today
4. **Focus**: Start a 25-minute Pomodoro session
5. **Profile**: See your XP and streak

## Need Help?

See [SETUP.md](./SETUP.md) for detailed instructions and troubleshooting.

## Next Steps

- Customize the app colors and branding
- Add Firebase authentication (optional)
- Deploy to production
- Add more features!

---

**Important:** Remember to add your real credentials in `.env` files!

