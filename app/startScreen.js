// app/start.js
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function StartScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Title */}
      <View style={styles.subcon}>
      <View style={styles.first}>
      <Text style={styles.title}>Welcome to UpTodo</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Please login to your account or create{"\n"}new account to continue
      </Text>
      </View>

      {/* Login Button */}
      <View style={styles.seco}>
      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => router.push("/login")}
      >
        <Text style={styles.loginText}>LOGIN</Text>
      </TouchableOpacity>

      {/* Create Account Button */}
      <TouchableOpacity
        style={styles.createButton}
        onPress={() => router.push("/createAccount")}
      >
        <Text style={styles.createText}>CREATE ACCOUNT</Text>
      </TouchableOpacity>
      </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "space-around",
    flexDirection:"column",
    alignItems: "center",
    padding: 20,
  },
  subcon: {
    // justifyContent:"space-around",
    // flexDirection:"column"
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#aaa",
    textAlign: "center",
    marginBottom: 40, // ✅ 400 se chhota rakha, ab normal space hoga
  },
  loginButton: {
    backgroundColor: "#8c7ff8",
    width: "100%",
    alignItems: "center",
    padding: 15,
    marginBottom: 20,
    borderRadius: 8,
  },
  loginText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  createButton: {
    borderWidth: 1,
    width: "100%",
    padding: 15,
    borderRadius: 8,
    borderColor: "#8c7ff8",
    alignItems: "center",
  },
  createText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
