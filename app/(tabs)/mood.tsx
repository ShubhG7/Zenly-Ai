import { Analytics } from "@/src/services/analytics";
import api from "@/src/services/api";
import { useAuthStore } from "@/src/store/useAuthStore";
import React, { useEffect, useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const MOODS = [
  { emoji: "😄", label: "Happy", value: "happy" },
  { emoji: "🙂", label: "Good", value: "good" },
  { emoji: "😐", label: "Okay", value: "okay" },
  { emoji: "😕", label: "Sad", value: "sad" },
  { emoji: "😰", label: "Anxious", value: "anxious" },
  { emoji: "😴", label: "Tired", value: "tired" },
];

interface MoodLog {
  id: string;
  mood: string;
  note: string | null;
  timestamp: Date;
}

export default function MoodScreen() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [recentMoods, setRecentMoods] = useState<MoodLog[]>([]);
  const { user } = useAuthStore();

  useEffect(() => {
    fetchRecentMoods();
  }, []);

  const fetchRecentMoods = async () => {
    try {
      const response = await api.get("/mood/history");
      setRecentMoods(response.data.moods);
    } catch (error) {
      console.error("Fetch moods error:", error);
    }
  };

  const logMood = async () => {
    if (!selectedMood) {
      Alert.alert("Select a Mood", "Please select how you're feeling today!");
      return;
    }

    setIsLoading(true);

    try {
      await api.post("/mood", { mood: selectedMood, note: note.trim() || null });
      
      Analytics.moodLogged(selectedMood);
      
      Alert.alert("Mood Logged!", "Your mood has been saved. Keep going! 💪");
      
      setSelectedMood(null);
      setNote("");
      fetchRecentMoods();
    } catch (error) {
      console.error("Log mood error:", error);
      Alert.alert("Error", "Failed to log mood. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const getMoodEmoji = (moodValue: string) => {
    const mood = MOODS.find((m) => m.value === moodValue);
    return mood?.emoji || "😐";
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mood Tracker 😊</Text>
        <Text style={styles.headerSubtitle}>
          Track how you're feeling each day
        </Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.moodSelector}>
          <Text style={styles.sectionTitle}>How are you feeling today?</Text>
          <View style={styles.moodGrid}>
            {MOODS.map((mood) => (
              <TouchableOpacity
                key={mood.value}
                style={[
                  styles.moodButton,
                  selectedMood === mood.value && styles.moodButtonSelected,
                ]}
                onPress={() => setSelectedMood(mood.value)}
              >
                <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                <Text
                  style={[
                    styles.moodLabel,
                    selectedMood === mood.value && styles.moodLabelSelected,
                  ]}
                >
                  {mood.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.noteSection}>
          <Text style={styles.sectionTitle}>Add a note (optional)</Text>
          <TextInput
            style={styles.noteInput}
            value={note}
            onChangeText={setNote}
            placeholder="What's on your mind?"
            placeholderTextColor="#999"
            multiline
            numberOfLines={4}
          />
        </View>

        <TouchableOpacity
          style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
          onPress={logMood}
          disabled={isLoading}
        >
          <Text style={styles.submitButtonText}>
            {isLoading ? "Logging..." : "Log Mood"}
          </Text>
        </TouchableOpacity>

        {recentMoods.length > 0 && (
          <View style={styles.historySection}>
            <Text style={styles.sectionTitle}>Recent Moods</Text>
            {recentMoods.slice(0, 5).map((mood) => (
              <View key={mood.id} style={styles.moodItem}>
                <Text style={styles.moodItemEmoji}>
                  {getMoodEmoji(mood.mood)}
                </Text>
                <View style={styles.moodItemContent}>
                  <Text style={styles.moodItemText}>{mood.mood}</Text>
                  {mood.note && (
                    <Text style={styles.moodItemNote}>{mood.note}</Text>
                  )}
                  <Text style={styles.moodItemDate}>
                    {new Date(mood.timestamp).toLocaleDateString()}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}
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
    backgroundColor: "#9B59B6",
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
    color: "#E8DAEF",
    marginTop: 4,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  moodSelector: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  moodGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  moodButton: {
    width: "30%",
    aspectRatio: 1,
    backgroundColor: "#FFF",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#E0E0E0",
  },
  moodButtonSelected: {
    borderColor: "#9B59B6",
    backgroundColor: "#F4EBF7",
  },
  moodEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 14,
    color: "#666",
    fontWeight: "600",
  },
  moodLabelSelected: {
    color: "#9B59B6",
  },
  noteSection: {
    marginBottom: 24,
  },
  noteInput: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: "top",
  },
  submitButton: {
    backgroundColor: "#9B59B6",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginBottom: 32,
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  historySection: {
    marginTop: 8,
  },
  moodItem: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: "flex-start",
  },
  moodItemEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  moodItemContent: {
    flex: 1,
  },
  moodItemText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    textTransform: "capitalize",
  },
  moodItemNote: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  moodItemDate: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
});

