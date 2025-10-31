import { Analytics } from "@/src/services/analytics";
import api from "@/src/services/api";
import { useAuthStore } from "@/src/store/useAuthStore";
import React, { useEffect, useState } from "react";
import {
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const WORK_DURATION = 25 * 60; // 25 minutes in seconds
const SHORT_BREAK = 5 * 60; // 5 minutes
const LONG_BREAK = 15 * 60; // 15 minutes

export default function FocusScreen() {
  const [timeLeft, setTimeLeft] = useState(WORK_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [sessionType, setSessionType] = useState<"work" | "short" | "long">("work");
  const [duration, setDuration] = useState(0);
  const { user, refreshUser } = useAuthStore();

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning && !isPaused) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, isPaused]);

  const handleComplete = async () => {
    setIsRunning(false);
    setDuration(WORK_DURATION - timeLeft);

    try {
      const response = await api.post("/focus/complete", {
        duration: WORK_DURATION - timeLeft,
      });

      const { xpEarned, streakIncremented } = response.data;

      Analytics.focusSessionCompleted(duration, xpEarned);

      if (streakIncremented) {
        const newStreak = (user?.streak || 0) + 1;
        Analytics.focusStreakIncremented(newStreak);
      }

      await refreshUser();

      Alert.alert(
        "Great Job! 🎉",
        `You earned ${xpEarned} XP!\n${streakIncremented ? "✨ Streak increased!" : ""}`,
        [{ text: "OK", onPress: () => resetTimer() }]
      );
    } catch (error) {
      console.error("Complete focus error:", error);
      Alert.alert("Error", "Failed to save session. Please try again.");
    }
  };

  const startTimer = () => {
    setIsRunning(true);
    setIsPaused(false);
  };

  const pauseTimer = () => {
    setIsPaused(true);
  };

  const resumeTimer = () => {
    setIsPaused(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTimeLeft(WORK_DURATION);
    setDuration(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Focus Timer ⏱️</Text>
        <Text style={styles.headerSubtitle}>
          Pomodoro Technique for Focus
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.timerContainer}>
          <View style={styles.timerCircle}>
            <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
            <Text style={styles.timerLabel}>
              {isRunning ? (isPaused ? "Paused" : "Focusing...") : "Ready to Focus"}
            </Text>
          </View>

          <View style={styles.controls}>
            {!isRunning ? (
              <TouchableOpacity style={styles.startButton} onPress={startTimer}>
                <Text style={styles.startButtonText}>Start Focus</Text>
              </TouchableOpacity>
            ) : (
              <>
                {isPaused ? (
                  <TouchableOpacity style={styles.resumeButton} onPress={resumeTimer}>
                    <Text style={styles.resumeButtonText}>Resume</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity style={styles.pauseButton} onPress={pauseTimer}>
                    <Text style={styles.pauseButtonText}>Pause</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity style={styles.resetButton} onPress={resetTimer}>
                  <Text style={styles.resetButtonText}>Reset</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{user?.xp || 0}</Text>
            <Text style={styles.statLabel}>Total XP</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{user?.streak || 0}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
        </View>

        <View style={styles.sessionTypes}>
          <TouchableOpacity
            style={[styles.sessionButton, sessionType === "work" && styles.sessionButtonActive]}
            onPress={() => {
              setSessionType("work");
              setTimeLeft(WORK_DURATION);
              resetTimer();
            }}
          >
            <Text style={styles.sessionButtonText}>Work</Text>
            <Text style={styles.sessionButtonTime}>25 min</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.sessionButton, sessionType === "short" && styles.sessionButtonActive]}
            onPress={() => {
              setSessionType("short");
              setTimeLeft(SHORT_BREAK);
              resetTimer();
            }}
          >
            <Text style={styles.sessionButtonText}>Short Break</Text>
            <Text style={styles.sessionButtonTime}>5 min</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.sessionButton, sessionType === "long" && styles.sessionButtonActive]}
            onPress={() => {
              setSessionType("long");
              setTimeLeft(LONG_BREAK);
              resetTimer();
            }}
          >
            <Text style={styles.sessionButtonText}>Long Break</Text>
            <Text style={styles.sessionButtonTime}>15 min</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    backgroundColor: "#E74C3C",
    padding: 20,
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFF",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#FADBD8",
    marginTop: 4,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  timerContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  timerCircle: {
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "#E74C3C",
    marginBottom: 32,
  },
  timerText: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#E74C3C",
    marginBottom: 8,
  },
  timerLabel: {
    fontSize: 16,
    color: "#999",
    fontWeight: "600",
  },
  controls: {
    flexDirection: "row",
    gap: 16,
  },
  startButton: {
    backgroundColor: "#E74C3C",
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 30,
  },
  startButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  pauseButton: {
    backgroundColor: "#F39C12",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 30,
  },
  pauseButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  resumeButton: {
    backgroundColor: "#27AE60",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 30,
  },
  resumeButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  resetButton: {
    backgroundColor: "#95A5A6",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 30,
  },
  resetButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  statsContainer: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  statValue: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#E74C3C",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: "#999",
    fontWeight: "600",
  },
  sessionTypes: {
    gap: 12,
  },
  sessionButton: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E0E0E0",
  },
  sessionButtonActive: {
    borderColor: "#E74C3C",
    backgroundColor: "#FDF0EF",
  },
  sessionButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  sessionButtonTime: {
    fontSize: 14,
    color: "#999",
  },
});

