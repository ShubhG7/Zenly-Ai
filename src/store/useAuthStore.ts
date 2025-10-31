import { Platform } from "react-native";
import { create } from "zustand";
import api from "../services/api";

// Conditional AsyncStorage import for web compatibility
let AsyncStorage: any;
if (Platform.OS !== "web") {
  AsyncStorage = require("@react-native-async-storage/async-storage").default;
} else {
  // Web fallback using localStorage
  AsyncStorage = {
    getItem: async (key: string) => {
      try {
        return localStorage.getItem(key);
      } catch (e) {
        return null;
      }
    },
    setItem: async (key: string, value: string) => {
      try {
        localStorage.setItem(key, value);
      } catch (e) {
        console.error("Failed to set item:", e);
      }
    },
    removeItem: async (key: string) => {
      try {
        localStorage.removeItem(key);
      } catch (e) {
        console.error("Failed to remove item:", e);
      }
    },
  };
}

interface User {
  id: string;
  name: string;
  email: string;
  xp: number;
  streak: number;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (email: string, name?: string) => Promise<void>;
  signUp: (email: string, name: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,
  isAuthenticated: false,

  signIn: async (email: string, name?: string) => {
    set({ isLoading: true });
    try {
      const response = await api.post("/auth/signin", { email });
      const { user, token } = response.data;

      await AsyncStorage.setItem("auth_token", token);
      await AsyncStorage.setItem("user", JSON.stringify(user));

      set({ user, token, isAuthenticated: true });
    } catch (error) {
      console.error("Sign in error:", error);
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  signUp: async (email: string, name: string) => {
    set({ isLoading: true });
    try {
      const response = await api.post("/auth/signup", { email, name });
      const { user, token } = response.data;

      await AsyncStorage.setItem("auth_token", token);
      await AsyncStorage.setItem("user", JSON.stringify(user));

      set({ user, token, isAuthenticated: true });
    } catch (error) {
      console.error("Sign up error:", error);
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  signOut: async () => {
    try {
      await AsyncStorage.removeItem("auth_token");
      await AsyncStorage.removeItem("user");
      set({ user: null, token: null, isAuthenticated: false });
    } catch (error) {
      console.error("Sign out error:", error);
    }
  },

  refreshUser: async () => {
    try {
      const response = await api.get("/user/me");
      const { user } = response.data;
      
      await AsyncStorage.setItem("user", JSON.stringify(user));
      set({ user });
    } catch (error) {
      console.error("Refresh user error:", error);
    }
  },
}));

// Initialize auth state from AsyncStorage
AsyncStorage.getItem("auth_token").then((token) => {
  if (token) {
    AsyncStorage.getItem("user").then((userStr) => {
      if (userStr) {
        const user = JSON.parse(userStr);
        useAuthStore.setState({ user, token, isAuthenticated: true });
      }
    });
  }
}).catch(() => {
  // Silently fail if AsyncStorage is not available (SSR)
});

