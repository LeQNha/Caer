import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import { LineChart } from "react-native-chart-kit";

export default function HomeScreen() {
  const username = "Minh"; // có thể truyền từ props hoặc lấy từ state/app context
  const [selectedMood, setSelectedMood] = useState(null);
  const AnyLineChart = LineChart as any;

  //   const moods = [
  //     { id: 1, label: "Very bad", emoji: "😫" },
  //     { id: 2, label: "Bad", emoji: "☹️" },
  //     { id: 3, label: "Normal", emoji: "😐" },
  //     { id: 4, label: "Good", emoji: "🙂" },
  //     { id: 5, label: "Happy", emoji: "😁" },
  //   ];
  const moods = [
    { id: 1, label: "Very Bad", emoji: "😫", score: 1 },
    { id: 2, label: "Bad", emoji: "☹️", score: 2 },
    { id: 3, label: "Normal", emoji: "😐", score: 3 },
    { id: 4, label: "Good", emoji: "🙂", score: 4 },
    { id: 5, label: "Happy", emoji: "😁", score: 5 },
  ];

  // Dữ liệu giả 7 ngày qua (số điểm)
  const weeklyData = [3, 4, 2, 5, 4, 3, 4];

  // Tính trung bình & đánh giá
  const averageScore = useMemo(() => {
    const sum = weeklyData.reduce((a, b) => a + b, 0);
    return (sum / weeklyData.length).toFixed(1);
  }, [weeklyData]);

  const averageLabel = useMemo(() => {
    if (Number(averageScore) < 1.5) return "Very bad 😫";
    if (Number(averageScore) < 2.5) return "Bad ☹️";
    if (Number(averageScore) < 3.5) return "Normal 😐";
    if (Number(averageScore) < 4.5) return "Good 🙂";

    return "Happy 😁";
  }, [averageScore]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Lời chào */}
      <Text style={styles.greeting}>Hello {username}</Text>
      <Text style={styles.subtitle}>What do you feel today!</Text>

      {/* Mức cảm xúc */}
      <View style={styles.moodContainer}>
        {moods.map((mood) => (
          <TouchableOpacity
            key={mood.id}
            style={[
              styles.moodButton,
              selectedMood === mood.id && styles.moodSelected,
            ]}
            onPress={() => setSelectedMood(mood.id)}
          >
            <Text style={styles.emoji}>{mood.emoji}</Text>
            <Text style={styles.moodLabel}>{mood.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Biểu đồ đường */}
      <Text style={styles.chartTitle}>Mood in the last 7 days</Text>
      <AnyLineChart
        data={{
          labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          datasets: [{ data: weeklyData }],
        }}
        width={Dimensions.get("window").width - 32}
        height={220}
        yAxisInterval={1}
        fromZero
        chartConfig={{
          backgroundColor: "#f5f5f5",
          backgroundGradientFrom: "#f5f5f5",
          backgroundGradientTo: "#f5f5f5",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          propsForDots: { r: "6", strokeWidth: "2", stroke: "#4CAF50" },
        }}
        style={{ borderRadius: 16, marginVertical: 8 }}
      />

      {/* Đánh giá trung bình */}
      <Text style={styles.averageText}>
        Tâm trạng trung bình 7 ngày qua:{" "}
        <Text style={{ fontWeight: "700" }}>{averageLabel}</Text> (
        {averageScore})
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: "center" },
  greeting: { fontSize: 28, fontWeight: "700", marginBottom: 8 },
  subtitle: { fontSize: 18, color: "#555", marginBottom: 20 },
  moodContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginBottom: 20,
  },
  moodButton: {
    alignItems: "center",
    padding: 8,
    borderRadius: 12,
  },
  moodSelected: {
    backgroundColor: "#d0f0c0",
  },
  emoji: { fontSize: 32 },
  moodLabel: { fontSize: 14, marginTop: 4 },
  chartTitle: { fontSize: 18, fontWeight: "600", marginBottom: 8 },
  averageText: { fontSize: 16, marginTop: 12, textAlign: "center" },
});
