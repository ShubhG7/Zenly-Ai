# Zenly AI - AI Wellness App for Indian Students 🧘‍♀️

**Zenly AI** is a mobile-first AI wellness app designed specifically for Indian Gen Z exam aspirants preparing for JEE, NEET, UPSC, and other competitive exams. Built with React Native (Expo), Node.js (Fastify), and PostgreSQL.

## 🌟 Features

- **🤖 AI Chatbot (Zen)**: Hinglish-speaking AI companion powered by Gemini 1.5 Pro
- **😊 Mood Tracking**: Daily mood logging with emoji selection and notes
- **⏱️ Focus Timer**: Pomodoro-style focus sessions with XP rewards
- **🎯 Gamification**: XP system and day streaks to keep students motivated
- **📊 Analytics**: Firebase Analytics integration for user engagement tracking
- **👤 User Profiles**: Track progress, XP, and streaks

## 🛠️ Tech Stack

### Frontend
- React Native with Expo
- Expo Router (file-based routing)
- Zustand (state management)
- Firebase (Auth & Analytics)
- Axios (API client)

### Backend
- Node.js with Fastify
- PostgreSQL with Prisma ORM
- Gemini 1.5 Pro API (Google AI)
- JWT authentication

## 📋 Prerequisites

- Node.js 18+ installed
- PostgreSQL database
- Firebase project with Authentication enabled
- Google Gemini API key

## 🚀 Getting Started

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the `backend` directory:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/zenly_ai"
   JWT_SECRET="your-super-secret-jwt-key-change-this"
   GEMINI_API_KEY="your-gemini-api-key"
   PORT=3000
   ```

4. **Set up the database**:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

5. **Start the backend server**:
   ```bash
   npm run dev
   ```

   The backend will be running at `http://localhost:3000`

### Frontend Setup

1. **Navigate to root directory**:
   ```bash
   cd ..
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Firebase**:
   Update `src/services/firebase.ts` with your Firebase configuration:
   ```typescript
   const firebaseConfig = {
     apiKey: "YOUR_FIREBASE_API_KEY",
     authDomain: "YOUR_FIREBASE_AUTH_DOMAIN",
     projectId: "YOUR_FIREBASE_PROJECT_ID",
     // ... other config
   };
   ```

4. **Configure API endpoint**:
   Update `src/services/api.ts` with your backend URL (if different from localhost)

5. **Start the Expo development server**:
   ```bash
   npm start
   ```

6. **Run on device/simulator**:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app (for physical devices)

## 📱 Project Structure

```
zenly-ai/
├── app/                           # Expo Router (file-based routing)
│   ├── (tabs)/                   # Main tab navigation
│   │   ├── chat.tsx              # Zen AI Chat interface
│   │   ├── mood.tsx              # Daily mood tracker
│   │   ├── focus.tsx             # Pomodoro focus timer
│   │   └── profile.tsx           # User profile & stats
│   ├── login.tsx                 # Auth modal
│   └── _layout.tsx               # Root layout
│
├── src/                           # Core application logic
│   ├── services/
│   │   ├── api.ts               # Axios HTTP client
│   │   ├── firebase.ts          # Firebase Auth setup
│   │   └── analytics.ts         # Firebase Analytics
│   └── store/                    # State management (Zustand)
│       ├── useAuthStore.ts      # Authentication state
│       └── useUserStore.ts      # User data & stats
│
├── backend/                       # Node.js backend
│   ├── src/
│   │   ├── index.js             # Fastify server entry
│   │   ├── routes/
│   │   │   ├── auth.js          # Authentication endpoints
│   │   │   ├── chat.js          # Chat with Gemini
│   │   │   ├── mood.js          # Mood logging
│   │   │   ├── focus.js         # Focus sessions
│   │   │   └── user.js          # User profile
│   │   ├── plugins/
│   │   │   └── prisma.js        # Prisma ORM plugin
│   │   └── utils/
│   │       ├── gemini.js        # Gemini API wrapper
│   │       └── auth.js          # JWT helpers
│   ├── prisma/
│   │   └── schema.prisma        # Database schema
│   └── package.json
│
├── components/                    # Reusable UI components
├── constants/                     # App constants & theme
├── assets/                        # Images, fonts, etc.
├── package.json                   # Frontend dependencies
├── README.md                      # This file
├── SETUP.md                       # Detailed setup guide
└── QUICKSTART.md                  # Quick start guide
```

## 🔑 API Endpoints

### Authentication
- `POST /auth/signup` - Create new user account
- `POST /auth/signin` - Sign in existing user

### Chat
- `POST /chat` - Send message to Zen AI (requires auth)

### Mood
- `POST /mood` - Log daily mood (requires auth)
- `GET /mood/history` - Get mood history (requires auth)
- `GET /mood/today` - Get today's mood logs (requires auth)

### Focus
- `POST /focus/complete` - Complete focus session (requires auth)
- `GET /focus/history` - Get focus history (requires auth)

### User
- `GET /user/me` - Get current user profile (requires auth)
- `PATCH /user/me` - Update user profile (requires auth)

## 🎮 User Features

### Zen Chat
- Hinglish-speaking AI companion
- Context-aware responses based on user's XP and streak
- Supportive and motivational tone

### Mood Tracker
- Log daily mood with 6 emoji options
- Optional notes for each mood entry
- View recent mood history

### Focus Timer
- Pomodoro technique (25 min work, 5 min short break, 15 min long break)
- Earn XP based on session duration (1 XP per minute)
- Automatic streak tracking
- Progress visualization

### Profile & Stats
- View total XP and current level
- Track day streaks
- See recent achievements and activity

## 🔐 Security Notes

- JWT tokens are used for authentication
- Store tokens securely in AsyncStorage
- Firebase Authentication for Google Sign-In
- Environment variables for sensitive data

## 📊 Analytics Events

The app tracks the following events:
- `login` - User signs in
- `signup` - New user registration
- `mood_logged` - Mood entry created
- `focus_session_completed` - Focus session finished
- `focus_streak_incremented` - Streak increased
- `chat_opened` - User opens chat
- `chat_message_sent` - Message sent to Zen
- `profile_viewed` - User views profile
- `xp_milestone` - XP milestone reached

## 🚧 Future Enhancements

- [ ] Push notifications for daily check-ins
- [ ] Social features (friends, leaderboards)
- [ ] In-app purchase for premium features
- [ ] Advanced analytics dashboard
- [ ] Customizable themes
- [ ] Offline mode support
- [ ] Chat history persistence
- [ ] Integration with study apps

## 📝 License

MIT License - feel free to use this project for your learning and development!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 💬 Support

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ for Indian Students**
