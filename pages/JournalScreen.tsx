// import React from "react";
// import { View, Text, StyleSheet } from "react-native";

// const JournalScreen: React.FC = () => {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.text}>Journal</Text>
//     </View>
//   );
// };

// export default JournalScreen;

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: "center", alignItems: "center" },
//   text: { fontSize: 24, fontWeight: "600" },
// });

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Platform,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import DateTimePicker from "@react-native-community/datetimepicker";

const JournalScreen: React.FC = () => {
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [note, setNote] = useState("");

  const handleDateChange = (_event: any, selectedDate?: Date) => {
    setShowPicker(false);
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.dateText}>
          {date.toLocaleDateString("en-GB")} {/* hiển thị dd/mm/yyyy */}
        </Text>
        <TouchableOpacity onPress={() => setShowPicker(true)}>
          <Icon name="calendar-outline" size={28} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Date Picker */}
      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={handleDateChange}
        />
      )}

      {/* Journal input */}
      <TextInput
        style={styles.textArea}
        placeholder="Write your journal here..."
        value={note}
        onChangeText={setNote}
        multiline
      />
    </View>
  );
};

export default JournalScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  dateText: { fontSize: 18, fontWeight: "600", color: "#333" },
  textArea: {
    flex: 1,
    textAlignVertical: "top",
    fontSize: 16,
    backgroundColor: "#f5f5f5",
    padding: 12,
    borderRadius: 8,
  },
});
