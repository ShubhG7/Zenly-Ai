import { Analytics } from "@/src/services/analytics";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const { user, signOut, refreshUser } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    Analytics.profileViewed();
    refreshUser();
  }, []);

  const handleSignOut = async () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          await signOut();
          // Navigate to login screen or show login modal
        },
      },
    ]);
  };

  const handleLogin = () => {
    // Show login modal
    router.push("/login");
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.container} edges={["top"]}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>
        <View style={styles.loginPrompt}>
          <Text style={styles.loginPromptText}>Please log in to view your profile</Text>
          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const level = Math.floor((user.xp || 0) / 100) + 1;
  const xpInCurrentLevel = (user.xp || 0) % 100;
  const xpForNextLevel = 100;

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user.name?.charAt(0)?.toUpperCase() || "U"}
              </Text>
            </View>
          </View>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>

        <View style={styles.statsSection}>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Text style={styles.statIconText}>🎯</Text>
            </View>
            <View style={styles.statContent}>
              <Text style={styles.statValue}>{user.xp || 0}</Text>
              <Text style={styles.statLabel}>Total XP</Text>
            </View>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Text style={styles.statIconText}>🔥</Text>
            </View>
            <View style={styles.statContent}>
              <Text style={styles.statValue}>{user.streak || 0}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
          </View>
        </View>

        <View style={styles.levelSection}>
          <View style={styles.levelHeader}>
            <Text style={styles.levelLabel}>Level {level}</Text>
            <Text style={styles.levelXP}>
              {xpInCurrentLevel} / {xpForNextLevel} XP
            </Text>
          </View>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${(xpInCurrentLevel / xpForNextLevel) * 100}%` },
              ]}
            />
          </View>
        </View>

        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.achievementItem}>
            <Text style={styles.achievementEmoji}>📊</Text>
            <View style={styles.achievementContent}>
              <Text style={styles.achievementTitle}>Mood Tracker</Text>
              <Text style={styles.achievementDesc}>Keep logging your daily mood!</Text>
            </View>
          </View>
          <View style={styles.achievementItem}>
            <Text style={styles.achievementEmoji}>⏱️</Text>
            <View style={styles.achievementContent}>
              <Text style={styles.achievementTitle}>Focus Timer</Text>
              <Text style={styles.achievementDesc}>
                {user.streak > 0
                  ? `You're on a ${user.streak} day streak! 🎉`
                  : "Start your focus journey today!"}
              </Text>
            </View>
          </View>
          <View style={styles.achievementItem}>
            <Text style={styles.achievementEmoji}>💬</Text>
            <View style={styles.achievementContent}>
              <Text style={styles.achievementTitle}>Zen Chat</Text>
              <Text style={styles.achievementDesc}>Chat with Zen anytime!</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Text style={styles.signOutButtonText}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    backgroundColor: "#27AE60",
    padding: 20,
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFF",
  },
  loginPrompt: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  loginPromptText: {
    fontSize: 16,
    color: "#999",
    marginBottom: 24,
    textAlign: "center",
  },
  loginButton: {
    backgroundColor: "#27AE60",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 30,
  },
  loginButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  content: {
    flex: 1,
    padding: 16,
  },
  profileCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    marginBottom: 16,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#27AE60",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFF",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: "#999",
  },
  statsSection: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#E8F8F5",
    justifyContent: "center",
    alignItems: "center",
  },
  statIconText: {
    fontSize: 24,
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  statLabel: {
    fontSize: 14,
    color: "#999",
  },
  levelSection: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  levelHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  levelLabel: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  levelXP: {
    fontSize: 14,
    color: "#999",
  },
  progressBar: {
    height: 8,
    backgroundColor: "#E0E0E0",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#27AE60",
    borderRadius: 4,
  },
  achievementsSection: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  achievementItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  achievementEmoji: {
    fontSize: 32,
    marginRight: 16,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  achievementDesc: {
    fontSize: 14,
    color: "#666",
  },
  signOutButton: {
    backgroundColor: "#E74C3C",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginBottom: 32,
  },
  signOutButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});

