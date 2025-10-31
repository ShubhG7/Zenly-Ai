import { create } from "zustand";
import { useAuthStore } from "./useAuthStore";

interface UserStats {
  totalFocusMinutes: number;
  totalMoodLogs: number;
  currentStreak: number;
  weeklyXP: number;
}

interface UserState {
  stats: UserStats | null;
  updateXP: (xp: number) => void;
  updateStreak: (streak: number) => void;
  refreshStats: () => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  stats: null,

  updateXP: (xp: number) => {
    const authUser = useAuthStore.getState().user;
    if (authUser) {
      useAuthStore.setState({
        user: { ...authUser, xp },
      });
    }
  },

  updateStreak: (streak: number) => {
    const authUser = useAuthStore.getState().user;
    if (authUser) {
      useAuthStore.setState({
        user: { ...authUser, streak },
      });
    }
  },

  refreshStats: async () => {
    // This can be expanded to fetch aggregate stats
    set({ stats: null });
  },
}));

