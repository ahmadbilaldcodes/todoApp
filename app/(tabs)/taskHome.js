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
  const [isCalendarVisible, setCalendarVisible] = useState(false);
  const [isTimeVisible, setTimeVisible] = useState(false);
  const [isPriorityVisible, setPriorityVisible] = useState(false);

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [taskDate, setTaskDate] = useState(new Date());
  const [taskTime, setTaskTime] = useState(new Date());
  const [tasks, setTasks] = useState([]);

  // 🔹 Toggle Add-task modal
  const toggleModal = () => setModalVisible(!isModalVisible);

  // 🔹 Step 1 → Next (open Calendar)
  const handleNext = () => {
    if (!taskTitle.trim()) return;
    setModalVisible(false);
    setCalendarVisible(true);
  };

  // 🔹 Step 2 → Select Date → open Time Picker
  const handleDateChange = (event, selectedDate) => {
    if (selectedDate) {
      setTaskDate(selectedDate);
      setCalendarVisible(false);
      setTimeVisible(true);
    } else {
      setCalendarVisible(false);
    }
  };

  // 🔹 Step 3 → Select Time → open Priority modal
  const handleTimeChange = (event, selectedTime) => {
    if (selectedTime) {
      setTaskTime(selectedTime);
      setTimeVisible(false);
      setPriorityVisible(true);
    } else {
      setTimeVisible(false);
    }
  };

  // 🔹 Step 4 → Save Task
  const handleSaveTask = (priority) => {
    const newTask = {
      id: Date.now().toString(),
      title: taskTitle,
      desc: taskDesc,
      date: taskDate.toDateString(),
      time: taskTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      priority,
    };

    setTasks([...tasks, newTask]);

    // reset
    setPriorityVisible(false);
    setTaskTitle("");
    setTaskDesc("");
  };

  return (
  <View style={styles.container}>
    {/* 🔝 Top Bar */}
    <View style={styles.topBar}>
      <Ionicons name="filter-outline" size={42} color="#e0e0e0" />
      <Text style={styles.title}>Index</Text>
      <Image
        source={{ uri: "https://i.pravatar.cc/100" }}
        style={styles.avatar}
      />
    </View>
    <View style={styles.midmain}>
      <Image 
      source={require('../(tabs)/images1/task.png')} 
      style={{ width: 250, height: 250 }} 
      />
      <Text style={styles.titles}>What do you want to do today?</Text>
      <Text style={styles.subTitles}>Tap + to add your tasks</Text>
    </View>

   <FlatList />

{/* ➕ Floating Add Button */}
<TouchableOpacity style={styles.navItemCenter} onPress={toggleModal}>
  <Ionicons name="add" size={32} color="white" />
</TouchableOpacity>

    {/* 📝 Add Task Modal */}
    <Modal isVisible={isModalVisible} onBackdropPress={toggleModal} style={styles.modal}>
      <View style={styles.modalContent}>
        <Text style={styles.modalTitle}>Add Task</Text>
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

        {/* Next button → Calendar */}
        <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
          <Ionicons name="arrow-forward-circle" size={32} color="white" />
        </TouchableOpacity>
      </View>
    </Modal>

    {/* 📅 Date Picker */}
    {isCalendarVisible && (
      <DateTimePicker
        value={taskDate}
        mode="date"
        display="default"
        onChange={handleDateChange}
      />
    )}

    {/* ⏰ Time Picker */}
    {isTimeVisible && (
      <DateTimePicker
        value={taskTime}
        mode="time"
        display="default"
        onChange={handleTimeChange}
      />
    )}

    {/* 🚩 Priority Modal */}
   import { Ionicons } from "@expo/vector-icons";

<Modal isVisible={isPriorityVisible} style={styles.modal}>
  <View style={styles.modalContent}>
    <Text style={styles.modalTitle}>Select Priority (1–10)</Text>

    <View style={styles.priorityGrid}>
      {Array.from({ length: 10 }, (_, i) => (
        <TouchableOpacity
          key={i + 1}
          style={styles.priorityBtn}
          onPress={() => handleSaveTask(i + 1)}
        >
          <Ionicons name="flag-outline" size={20} color="white" style={{ marginRight: 6 }} />
          <Text style={styles.priorityText}>{i + 1}</Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
</Modal>


  </View>
);
}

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
  midmain:{flexDirection:"column",paddingTop:120,gap:15,alignItems:"center"},
  titles: { color: "white", fontSize: 20 },
  subTitles: { color: "gray", fontSize: 14},
  avatar: { width: 42, height: 42, borderRadius: 20 },
  illustration: {
    width: 227,
    height: 227,
    resizeMode: "contain",
    alignSelf: "center",
    marginTop: 80,
  },
  question: { color: "white", fontSize: 18, fontWeight: "600", textAlign: "center", marginTop: 20 },
  subtitle: { color: "gray", fontSize: 14, textAlign: "center", marginTop: 5 },
  bottomNav: {
    position: "absolute",
    bottom: 0,
    height: 100,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    width: "100%",
    backgroundColor: "#1e1e1e",
    paddingVertical: 10,
  },
  navItem: { alignItems: "center", marginBottom: 12 },
  navText: { color: "white", fontSize: 11, marginTop: 4 },
  navItemCenter: {
  backgroundColor: "#7c4dff",
  width: 60,
  height: 60,
  borderRadius: 30,
  justifyContent: "center",
  alignItems: "center",
  position: "absolute",
  // marginVertical:"0",
  // marginHorizontal:"30",
  bottom: -28,          // 🔹 Stick to bottom
  alignSelf: "center", // 🔹 Center horizontally
  elevation: 5,        // 🔹 Add shadow (Android)
  shadowColor: "#000000ff", // 🔹 Add shadow (iOS)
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
  input: {
    backgroundColor: "#000000ff",
    color: "white",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  iconRow: { flexDirection: "row" ,gap:50 },
  nextBtn: { alignSelf: "flex-end"},
  taskItem: { backgroundColor: "#0a0a0aff", margin: 10, padding: 15, borderRadius: 10 },
  taskTitle: { color: "white", fontSize: 16, fontWeight: "600" },
  taskDesc: { color: "gray", fontSize: 13, marginVertical: 4 },
  taskMeta: { color: "#b4b4b4ff", fontSize: 12 },
priorityGrid: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "center",
  marginTop: 10,
  paddingBottom:250
},
priorityBtn: {
  flexDirection: "row",  // 🔹 icon + number
  alignItems: "center",
  justifyContent: "center",
  width: 80,
  height: 80,
  margin: 6,
  borderRadius: 10,
  backgroundColor: "#272727",
},
priorityText: {
  color: "white",
  fontSize: 16,
  fontWeight: "600",
},

});
