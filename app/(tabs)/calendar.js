import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Calendar } from "react-native-calendars";

export default function CalendarScreen() {
  const [selectedDate, setSelectedDate] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📅Calendar</Text>

      <Calendar
        onDayPress={(day) => setSelectedDate(day.dateString)}
        markedDates={{
          [selectedDate]: { selected: true, selectedColor: "#7c4dff" },
        }}
        theme={{
          backgroundColor: "#121212",
          calendarBackground: "#1e1e1e",
          textSectionTitleColor: "#fff",
          dayTextColor: "#fff",
          todayTextColor: "#7c4dff",
          selectedDayTextColor: "#fff",
          selectedDayBackgroundColor: "#7c4dff",
          monthTextColor: "#fff",
          arrowColor: "#7c4dff",
        }}
      />

      {selectedDate ? (
        <Text style={styles.selectedDate}>Selected: {selectedDate}</Text>
      ) : (
        <Text style={styles.selectedDate}>No date selected</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", paddingTop: 60 },
  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  selectedDate: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    marginTop: 20,
  },
});
