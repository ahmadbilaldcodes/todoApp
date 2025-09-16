import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function IndexScreen() {
  const router = useRouter();

  const [tasks, setTasks] = useState([
    {
      id: "1",
      title: "Buy groceries",
      date: "2025-09-15",
      time: "10:00 AM",
      priority: 5,
      completed: false,
    },
    {
      id: "2",
      title: "Finish project",
      date: "2025-09-16",
      time: "02:00 PM",
      priority: 9,
      completed: true,
    },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | today | tomorrow | completed

  // ✅ Filtering logic
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const filteredTasks = tasks
    .filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((task) => {
      if (filter === "today") return task.date === today && !task.completed;
      if (filter === "tomorrow") return task.date === tomorrow && !task.completed;
      if (filter === "completed") return task.completed;
      return true; // all
    });

  const renderTask = ({ item }) => (
    <View style={styles.taskCard}>
      <View style={styles.taskRow}>
        <Text
          style={[
            styles.taskTitle,
            item.completed && { textDecorationLine: "line-through", color: "#888" },
          ]}
        >
          {item.title}
        </Text>
        <View
          style={[
            styles.priorityBadge,
            { backgroundColor: getPriorityColor(item.priority) },
          ]}
        >
          <Text style={styles.priorityText}>{item.priority}</Text>
        </View>
      </View>
      <Text style={styles.taskDate}>📅 {item.date}</Text>
      <Text style={styles.taskDate}>⏰ {item.time}</Text>
    </View>
  );

  // 🔥 Priority color logic
  const getPriorityColor = (priority) => {
    if (priority <= 3) return "#4caf50"; // Green = Low
    if (priority <= 7) return "#ff9800"; // Orange = Medium
    return "#f44336"; // Red = High
  };

  return (
    <View style={styles.container}>
      {/* Header row with "TaskHome" button */}
      <View style={styles.topBar}>
        <Text style={styles.header}>📋 My Tasks</Text>
        <TouchableOpacity
          style={styles.taskHomeBtn}
          onPress={() => router.push("/taskHome")}
        >
          <Ionicons name="add-circle-outline" size={26} color="white" />
          <Text style={styles.taskHomeText}>Task</Text>
        </TouchableOpacity>
      </View>

      {/* Search bar */}
      <TextInput
        style={styles.searchInput}
        placeholder="🔍 Search tasks..."
        placeholderTextColor="#999"
        value={search}
        onChangeText={setSearch}
      />

      {/* Filter buttons */}
      <View style={styles.filterRow}>
        <TouchableOpacity
          style={[styles.filterBtn, filter === "all" && styles.activeFilter]}
          onPress={() => setFilter("all")}
        >
          <Text style={styles.filterText}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterBtn, filter === "today" && styles.activeFilter]}
          onPress={() => setFilter("today")}
        >
          <Text style={styles.filterText}>Today</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterBtn, filter === "tomorrow" && styles.activeFilter]}
          onPress={() => setFilter("tomorrow")}
        >
          <Text style={styles.filterText}>Tomorrow</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterBtn, filter === "completed" && styles.activeFilter]}
          onPress={() => setFilter("completed")}
        >
          <Text style={styles.filterText}>Completed</Text>
        </TouchableOpacity>
      </View>

      {/* Task list */}
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={renderTask}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/taskHome")}
      >
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", padding: 20 },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  header: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
  taskHomeBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#333",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  taskHomeText: { color: "white", marginLeft: 6 },
  searchInput: {
    backgroundColor: "#1e1e1e",
    color: "white",
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  filterBtn: {
    backgroundColor: "#1e1e1e",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  activeFilter: {
    backgroundColor: "#7c4dff",
  },
  filterText: { color: "white", fontSize: 14 },
  taskCard: {
    backgroundColor: "#1e1e1e",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  taskRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  taskTitle: { color: "white", fontSize: 18, fontWeight: "bold" },
  taskDate: { color: "#aaa", marginTop: 5 },
  priorityBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  priorityText: { color: "white", fontWeight: "bold" },
  addButton: {
    position: "absolute",
    right: 20,
    bottom: 30,
    backgroundColor: "#7c4dff",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
});
