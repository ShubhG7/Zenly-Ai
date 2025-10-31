import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithCredential, signOut } from "firebase/auth";
import { Platform } from "react-native";

// Complete auth session for Google Sign-In
WebBrowser.maybeCompleteAuthSession();

// Firebase config - replace with your Firebase project config
const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_FIREBASE_AUTH_DOMAIN",
  projectId: "YOUR_FIREBASE_PROJECT_ID",
  storageBucket: "YOUR_FIREBASE_STORAGE_BUCKET",
  messagingSenderId: "YOUR_FIREBASE_MESSAGING_SENDER_ID",
  appId: "YOUR_FIREBASE_APP_ID",
};

// Check if Firebase config is valid (not placeholder values)
const hasValidFirebaseConfig = firebaseConfig.apiKey && 
  !firebaseConfig.apiKey.includes("YOUR_") &&
  firebaseConfig.projectId && 
  !firebaseConfig.projectId.includes("YOUR_");

// Initialize Firebase only if config is valid
let app: any = null;
let auth: any = null;

if (hasValidFirebaseConfig) {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
  } catch (error) {
    console.warn("Firebase initialization failed:", error);
  }
} else {
  console.warn("⚠️ Firebase not configured. Please add your Firebase credentials in src/services/firebase.ts");
}

export { auth };

// Google Sign-In for Expo
export const useGoogleAuth = () => {
  const [request, response, promptAsync] = Google.useAuthRequest({
    iosClientId: "YOUR_IOS_CLIENT_ID",
    androidClientId: "YOUR_ANDROID_CLIENT_ID",
    webClientId: "YOUR_WEB_CLIENT_ID",
  });

  const signInWithGoogle = async () => {
    try {
      const result = await promptAsync();
      
      if (result.type === "success") {
        const { authentication } = result;
        
        // For mobile, use the id token to sign in with Firebase
        if (Platform.OS !== "web" && authentication?.idToken) {
          const credential = GoogleAuthProvider.credential(
            authentication.idToken,
            authentication.accessToken
          );
          const userCredential = await signInWithCredential(auth, credential);
          return userCredential.user;
        }
        
        // For web, Firebase handles it automatically
        if (Platform.OS === "web" && auth.currentUser) {
          return auth.currentUser;
        }
      }
      
      return null;
    } catch (error) {
      console.error("Google Sign-In Error:", error);
      throw error;
    }
  };

  const logOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Sign Out Error:", error);
      throw error;
    }
  };

  return {
    signInWithGoogle,
    logOut,
    request,
    response,
  };
};

export default app;

// Export config validation flag
export { hasValidFirebaseConfig };

