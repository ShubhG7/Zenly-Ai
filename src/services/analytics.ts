import { Analytics as FirebaseAnalytics, getAnalytics, logEvent } from "firebase/analytics";
import { app } from "./firebase";

// Initialize Firebase Analytics
let analytics: FirebaseAnalytics | null = null;

try {
  if (typeof window !== 'undefined' && app) {
    analytics = getAnalytics(app);
  }
} catch (error) {
  console.log("Analytics not initialized:", error);
}

// Analytics events
export const logAnalyticsEvent = (eventName: string, params?: Record<string, any>) => {
  if (!analytics) {
    console.log("Analytics not available");
    return;
  }
  
  try {
    logEvent(analytics, eventName, params);
  } catch (error) {
    console.error("Analytics error:", error);
  }
};

// Specific event helpers
export const Analytics = {
  // User events
  login: () => logAnalyticsEvent("login"),
  signup: () => logAnalyticsEvent("signup"),
  
  // Mood events
  moodLogged: (mood: string) => logAnalyticsEvent("mood_logged", { mood }),
  
  // Focus events
  focusSessionCompleted: (duration: number, xpEarned: number) =>
    logAnalyticsEvent("focus_session_completed", { duration, xpEarned }),
  focusStreakIncremented: (streak: number) =>
    logAnalyticsEvent("focus_streak_incremented", { streak }),
  
  // Chat events
  chatOpened: () => logAnalyticsEvent("chat_opened"),
  chatMessageSent: (messageLength: number) =>
    logAnalyticsEvent("chat_message_sent", { messageLength }),
  
  // Profile events
  profileViewed: () => logAnalyticsEvent("profile_viewed"),
  xpMilestone: (xp: number) => logAnalyticsEvent("xp_milestone", { xp }),
};

