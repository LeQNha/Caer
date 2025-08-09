// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   TouchableOpacity,
//   Modal,
//   TextInput,
//   Button,
// } from "react-native";
// import { Swipeable } from "react-native-gesture-handler";

// interface Habit {
//   id: string;
//   name: string;
//   done: boolean;
//   timesPerDay: number;
//   reminder: string;
// }

// const HabitsScreen: React.FC = () => {
//   const [habits, setHabits] = useState<Habit[]>([
//     {
//       id: "1",
//       name: "Uống 2 lít nước",
//       done: true,
//       timesPerDay: 1,
//       reminder: "08:00",
//     },
//     {
//       id: "2",
//       name: "Tập thể dục",
//       done: false,
//       timesPerDay: 1,
//       reminder: "07:00",
//     },
//     {
//       id: "3",
//       name: "Đọc sách",
//       done: false,
//       timesPerDay: 1,
//       reminder: "20:00",
//     },
//   ]);

//   const [modalVisible, setModalVisible] = useState(false);
//   const [newHabitName, setNewHabitName] = useState("");
//   const [newHabitReminder, setNewHabitReminder] = useState("");

//   const toggleHabit = (id: string) => {
//     setHabits((prev) =>
//       prev.map((habit) =>
//         habit.id === id ? { ...habit, done: !habit.done } : habit
//       )
//     );
//   };

//   const deleteHabit = (id: string) => {
//     setHabits((prev) => prev.filter((habit) => habit.id !== id));
//   };

//   const addHabit = () => {
//     if (!newHabitName) return;
//     setHabits((prev) => [
//       ...prev,
//       {
//         id: Date.now().toString(),
//         name: newHabitName,
//         done: false,
//         timesPerDay: 1,
//         reminder: newHabitReminder || "",
//       },
//     ]);
//     setNewHabitName("");
//     setNewHabitReminder("");
//     setModalVisible(false);
//   };

//   const progress = habits.length
//     ? (habits.filter((h) => h.done).length / habits.length) * 100
//     : 0;

//   const renderRightActions = (id: string) => (
//     <TouchableOpacity
//       style={styles.deleteButton}
//       onPress={() => deleteHabit(id)}
//     >
//       <Text style={styles.deleteText}>Xóa</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={habits}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => (
//           <Swipeable renderRightActions={() => renderRightActions(item.id)}>
//             <View style={styles.habitItem}>
//               <View style={{ flex: 1 }}>
//                 <Text style={styles.habitName}>{item.name}</Text>
//                 <Text style={styles.habitReminder}>
//                   Reminder: {item.reminder}
//                 </Text>
//               </View>
//               <TouchableOpacity
//                 style={[styles.statusButton, item.done && styles.doneButton]}
//                 onPress={() => toggleHabit(item.id)}
//               >
//                 <Text style={styles.statusText}>{item.done ? "✅" : "❌"}</Text>
//               </TouchableOpacity>
//             </View>
//           </Swipeable>
//         )}
//         contentContainerStyle={{ paddingBottom: 80 }}
//       />

//       {/* Progress Bar */}
//       <View style={styles.progressContainer}>
//         <Text>Tiến độ hôm nay</Text>
//         <View style={styles.progressBar}>
//           <View style={[styles.progressFill, { width: `${progress}%` }]} />
//         </View>
//         <Text>{Math.round(progress)}%</Text>
//       </View>

//       {/* Add Button */}
//       <TouchableOpacity
//         style={styles.addButton}
//         onPress={() => setModalVisible(true)}
//       >
//         <Text style={styles.addButtonText}>＋</Text>
//       </TouchableOpacity>

//       {/* Modal thêm thói quen */}
//       <Modal visible={modalVisible} animationType="slide" transparent>
//         <View style={styles.modalContainer}>
//           <View style={styles.modalContent}>
//             <Text style={{ fontSize: 18, fontWeight: "bold" }}>
//               Thêm thói quen mới
//             </Text>
//             <TextInput
//               style={styles.input}
//               placeholder="Tên thói quen"
//               value={newHabitName}
//               onChangeText={setNewHabitName}
//             />
//             <TextInput
//               style={styles.input}
//               placeholder="Giờ nhắc (vd: 08:00)"
//               value={newHabitReminder}
//               onChangeText={setNewHabitReminder}
//             />
//             <Button title="Thêm" onPress={addHabit} />
//             <Button title="Hủy" onPress={() => setModalVisible(false)} />
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// export default HabitsScreen;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#fff", padding: 20 },
//   habitItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#f8f8f8",
//     padding: 10,
//     marginBottom: 10,
//     borderRadius: 8,
//   },
//   habitName: { fontSize: 16, fontWeight: "500" },
//   habitReminder: { fontSize: 12, color: "#666" },
//   statusButton: {
//     padding: 5,
//     borderRadius: 5,
//     backgroundColor: "#ddd",
//   },
//   doneButton: { backgroundColor: "#b2f2bb" },
//   statusText: { fontSize: 18 },
//   addButton: {
//     position: "absolute",
//     bottom: 20,
//     right: 20,
//     backgroundColor: "#4caf50",
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     alignItems: "center",
//     justifyContent: "center",
//     elevation: 3,
//   },
//   addButtonText: { fontSize: 28, color: "#fff" },
//   modalContainer: {
//     flex: 1,
//     backgroundColor: "rgba(0,0,0,0.3)",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   modalContent: {
//     backgroundColor: "#fff",
//     padding: 20,
//     borderRadius: 8,
//     width: "80%",
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     padding: 8,
//     marginVertical: 8,
//     borderRadius: 5,
//   },
//   progressContainer: {
//     padding: 10,
//     backgroundColor: "#fff",
//     position: "absolute",
//     bottom: 80,
//     left: 20,
//     right: 20,
//     borderRadius: 8,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 5,
//     elevation: 3,
//   },
//   progressBar: {
//     height: 8,
//     backgroundColor: "#eee",
//     borderRadius: 4,
//     overflow: "hidden",
//     marginVertical: 5,
//   },
//   progressFill: {
//     height: "100%",
//     backgroundColor: "#4caf50",
//   },
//   deleteButton: {
//     backgroundColor: "red",
//     justifyContent: "center",
//     alignItems: "center",
//     width: 80,
//     borderRadius: 8,
//     marginBottom: 10,
//   },
//   deleteText: { color: "#fff", fontWeight: "bold" },
// });

import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  Button,
  Platform,
} from "react-native";
import { Swipeable } from "react-native-gesture-handler";

interface Habit {
  id: string;
  name: string;
  done: boolean;
  timesPerDay: number;
  reminder: string;
}

const HabitsScreen: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>([
    {
      id: "1",
      name: "Uống 2 lít nước",
      done: true,
      timesPerDay: 1,
      reminder: "08:00",
    },
    {
      id: "2",
      name: "Tập thể dục",
      done: false,
      timesPerDay: 1,
      reminder: "07:00",
    },
    {
      id: "3",
      name: "Đọc sách",
      done: false,
      timesPerDay: 1,
      reminder: "20:00",
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [newHabitName, setNewHabitName] = useState("");
  const [reminderTime, setReminderTime] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);

  const toggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id ? { ...habit, done: !habit.done } : habit
      )
    );
  };

  const deleteHabit = (id: string) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
  };

  const addHabit = () => {
    if (!newHabitName) return;
    const hours = reminderTime.getHours().toString().padStart(2, "0");
    const minutes = reminderTime.getMinutes().toString().padStart(2, "0");
    const formattedTime = `${hours}:${minutes}`;

    setHabits((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        name: newHabitName,
        done: false,
        timesPerDay: 1,
        reminder: formattedTime,
      },
    ]);
    setNewHabitName("");
    setModalVisible(false);
  };

  const progress = habits.length
    ? (habits.filter((h) => h.done).length / habits.length) * 100
    : 0;

  const renderRightActions = (id: string) => (
    <TouchableOpacity
      style={styles.deleteButton}
      onPress={() => deleteHabit(id)}
    >
      <Text style={styles.deleteText}>Xóa</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Swipeable renderRightActions={() => renderRightActions(item.id)}>
            <View style={styles.habitItem}>
              <View style={{ flex: 1 }}>
                <Text style={styles.habitName}>{item.name}</Text>
                <Text style={styles.habitReminder}>Nhắc: {item.reminder}</Text>
              </View>
              <TouchableOpacity
                style={[styles.statusButton, item.done && styles.doneButton]}
                onPress={() => toggleHabit(item.id)}
              >
                <Text style={styles.statusText}>{item.done ? "✅" : "❌"}</Text>
              </TouchableOpacity>
            </View>
          </Swipeable>
        )}
        contentContainerStyle={{ paddingBottom: 80 }}
      />

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <Text>Today progress </Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
        <Text>{Math.round(progress)}%</Text>
      </View>

      {/* Add Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.addButtonText}>＋</Text>
      </TouchableOpacity>

      {/* Modal thêm thói quen */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>
              Add new habits
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Title"
              value={newHabitName}
              onChangeText={setNewHabitName}
            />

            {/* Time Picker */}
            <TouchableOpacity
              style={styles.input}
              onPress={() => setShowTimePicker(true)}
            >
              <Text>
                Reminder: {reminderTime.getHours().toString().padStart(2, "0")}:
                {reminderTime.getMinutes().toString().padStart(2, "0")}
              </Text>
            </TouchableOpacity>

            {showTimePicker && (
              <DateTimePicker
                value={reminderTime}
                mode="time"
                is24Hour={true}
                display={Platform.OS === "ios" ? "spinner" : "default"}
                onChange={(event, selectedDate) => {
                  setShowTimePicker(Platform.OS === "ios");
                  if (selectedDate) setReminderTime(selectedDate);
                }}
              />
            )}

            <Button title="Thêm" onPress={addHabit} />
            <Button title="Hủy" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default HabitsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  habitItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
  habitName: { fontSize: 16, fontWeight: "500" },
  habitReminder: { fontSize: 12, color: "#666" },
  statusButton: {
    padding: 5,
    borderRadius: 5,
    backgroundColor: "#ddd",
  },
  doneButton: { backgroundColor: "#b2f2bb" },
  statusText: { fontSize: 18 },
  addButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: "#4caf50",
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  addButtonText: { fontSize: 28, color: "#fff" },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 8,
    width: "80%",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginVertical: 8,
    borderRadius: 5,
  },
  progressContainer: {
    padding: 10,
    backgroundColor: "#fff",
    position: "absolute",
    bottom: 80,
    left: 20,
    right: 20,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  progressBar: {
    height: 8,
    backgroundColor: "#eee",
    borderRadius: 4,
    overflow: "hidden",
    marginVertical: 5,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#4caf50",
  },
  deleteButton: {
    backgroundColor: "red",
    justifyContent: "center",
    alignItems: "center",
    width: 80,
    borderRadius: 8,
    marginBottom: 10,
  },
  deleteText: { color: "#fff", fontWeight: "bold" },
});
