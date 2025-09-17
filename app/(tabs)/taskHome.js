import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Modal from "react-native-modal";

export default function TaskHome() {
  const [isModalVisible, setModalVisible] = useState(false);
  const [step, setStep] = useState(1);

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [taskDate, setTaskDate] = useState(new Date());
  const [taskTime, setTaskTime] = useState(new Date());
  const [tasks, setTasks] = useState([]);
  const [editingTaskId, setEditingTaskId] = useState(null); // 🔹 Track task being edited

  // Toggle modal
  const toggleModal = () => {
    setModalVisible(!isModalVisible);
    setStep(1);
    if (!isModalVisible) resetTaskFields();
  };

  // Reset input fields
  const resetTaskFields = () => {
    setTaskTitle("");
    setTaskDesc("");
    setTaskDate(new Date());
    setTaskTime(new Date());
    setEditingTaskId(null);
  };

  // Step navigation
  const handleNext = () => {
    if (!taskTitle.trim()) return;
    setStep(2);
  };

  const handleDateChange = (event, selectedDate) => {
    if (selectedDate) {
      setTaskDate(selectedDate);
      setStep(3);
    } else {
      setStep(1);
    }
  };

  const handleTimeChange = (event, selectedTime) => {
    if (selectedTime) {
      setTaskTime(selectedTime);
      setStep(4);
    } else {
      setStep(2);
    }
  };

  // Save or update task
  const handleSaveTask = (priority) => {
    if (editingTaskId) {
      // Update existing task
      setTasks(tasks.map((t) =>
        t.id === editingTaskId
          ? {
              ...t,
              title: taskTitle,
              desc: taskDesc,
              date: taskDate.toDateString(),
              time: taskTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              priority,
            }
          : t
      ));
    } else {
      // Add new task
      const newTask = {
        id: Date.now().toString(),
        title: taskTitle,
        desc: taskDesc,
        date: taskDate.toDateString(),
        time: taskTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        priority,
      };
      setTasks([...tasks, newTask]);
    }

    toggleModal(); // Close modal
  };

  // Delete task
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Edit task
  const handleEditTask = (task) => {
    setTaskTitle(task.title);
    setTaskDesc(task.desc);
    setTaskDate(new Date(task.date));
    setTaskTime(new Date(`1970-01-01T${task.time}`));
    setEditingTaskId(task.id);
    setModalVisible(true);
    setStep(1);
  };

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Ionicons name="filter-outline" size={42} color="#e0e0e0" />
        <Text style={styles.title}>Index</Text>
        <Image
          source={{ uri: "https://i.pravatar.cc/100" }}
          style={styles.avatar}
        />
      </View>

      {/* Middle Illustration */}
      {tasks.length === 0 && (
        <View style={styles.midmain}>
          <Image
            source={require("../(tabs)/images1/task.png")}
            style={{ width: 250, height: 250 }}
          />
          <Text style={styles.titles}>What do you want to do today?</Text>
          <Text style={styles.subTitles}>Tap + to add your tasks</Text>
        </View>
      )}

      {/* Task List */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleEditTask(item)}>
            <View style={styles.taskItem}>
              <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                <View>
                  <Text style={styles.taskTitle}>{item.title}</Text>
                  <Text style={styles.taskDesc}>{item.desc}</Text>
                  <Text style={styles.taskMeta}>
                    📅{item.date} {"\n"} ⏰{item.time} |    Priority: {item.priority}
                  </Text>
                </View>
                <TouchableOpacity onPress={() => handleDeleteTask(item.id)}>
                  <Ionicons name="trash-outline" padding={20} size={30} color="red" />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Floating Add Button */}
      <TouchableOpacity style={styles.navItemCenter} onPress={toggleModal}>
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>

      {/* Modal Steps */}
      <Modal isVisible={isModalVisible} onBackdropPress={toggleModal} style={styles.modal}>
        <View style={styles.modalContent}>
          {step === 1 && (
            <>
              <Text style={styles.modalTitle}>{editingTaskId ? "Edit Task" : "Add Task"}</Text>
              <TextInput
                style={styles.input}
                placeholder="Title"
                placeholderTextColor="#888"
                value={taskTitle}
                onChangeText={setTaskTitle}
              />
              <TextInput
                style={styles.input}
                placeholder="Description"
                placeholderTextColor="#888"
                value={taskDesc}
                onChangeText={setTaskDesc}
              />
              <View style={styles.iconRow}>
                <Ionicons name="time-outline" size={24} color="white" />
                <Ionicons name="pricetag-outline" size={24} color="white" />
                <Ionicons name="flag-outline" size={24} color="white" />
              </View>
              <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
                <Ionicons name="arrow-forward-circle" size={32} color="white" />
              </TouchableOpacity>
            </>
          )}

          {step === 2 && (
            <DateTimePicker
              value={taskDate}
              mode="date"
              display="default"
              onChange={handleDateChange}
            />
          )}

          {step === 3 && (
            <DateTimePicker
              value={taskTime}
              mode="time"
              display="default"
              onChange={handleTimeChange}
            />
          )}

          {step === 4 && (
            <>
              <Text style={styles.modalTitle}>Select Priority (1–10)</Text>
              <View style={styles.priorityGrid}>
                {Array.from({ length: 10 }, (_, i) => (
                  <TouchableOpacity
                    key={i + 1}
                    style={styles.priorityBtn}
                    onPress={() => handleSaveTask(i + 1)}
                  >
                    <Ionicons
                      name="flag-outline"
                      size={20}
                      color="white"
                      style={{ marginRight: 6 }}
                    />
                    <Text style={styles.priorityText}>{i + 1}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}
        </View>
      </Modal>
    </View>
  );
}

// Styles remain the same
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212" },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "90%",
    marginTop: 65,
    alignSelf: "center",
  },
  title: { color: "white", fontSize: 20 },
  midmain: { flexDirection: "column", paddingTop: 120, gap: 15, alignItems: "center" },
  titles: { color: "white", fontSize: 20 },
  subTitles: { color: "gray", fontSize: 14 },
 avatar: { width: 42, height: 42, borderRadius: 20 },
  navItemCenter: {
    backgroundColor: "#7c4dff",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: -28,
    alignSelf: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },
  modal: { justifyContent: "flex-end", margin: 0 },
  modalContent: {
    backgroundColor: "#363636",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalTitle: { color: "white", fontSize: 18, fontWeight: "600", marginBottom: 15 },
  input: { backgroundColor: "#000", color: "white", padding: 12, borderRadius: 8, marginBottom: 15 },
  iconRow: { flexDirection: "row", justifyContent: "space-around", marginBottom: 10 },
  nextBtn: { alignSelf: "flex-end" },
  taskItem: { backgroundColor: "#0a0a0a", margin: 10, padding: 15, borderRadius: 10 },
  taskTitle: { color: "white", fontSize: 16, fontWeight: "600" },
  taskDesc: { color: "gray", fontSize: 13, marginVertical: 4 },
  taskMeta: { color: "#b4b4b4", fontSize: 18 },
  priorityGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", marginTop: 10 },
  priorityBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: 80,
    height: 80,
    margin: 6,
    borderRadius: 10,
    backgroundColor: "#272727",
  },
  priorityText: { color: "white", fontSize: 16, fontWeight: "600" },
});
