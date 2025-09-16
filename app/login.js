import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      const storedUser = await AsyncStorage.getItem("user");

      if (storedUser) {
        const { username: savedUsername, password: savedPassword } =
          JSON.parse(storedUser);

        if (username === savedUsername && password === savedPassword) {
          Alert.alert("Success", "Login Successful!");
          router.replace("/taskHome"); // ✅ go to TaskHome screen
        } else {
          Alert.alert("Error", "Invalid username or password");
        }
      } else {
        Alert.alert("Error", "No account found. Please create one.");
      }
    } catch (error) {
      Alert.alert("Error", "Something went wrong while logging in");
    }
  };

  const handleGoogleLogin = () => {
    Alert.alert("Google Login", "Try Again!");
  };

  const handleAppleLogin = () => {
    Alert.alert("Apple Login", "Try Again!");
  };
   const navigation = useNavigation()
  return (
    <View style={styles.container}>
      {/* ✅ Back Button at Top Right */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push("./startScreen")}
      >
        <Text style={styles.backText}>↩</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Login</Text>

      <View style={styles.texts}>
      <Text style={styles.text}>username</Text>
      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor="#aaa"
        autoCapitalize="none"
        value={username}
        onChangeText={setUsername}
      />

      <Text style={styles.text}>password</Text>
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#aaa"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      </View>

      {/* Login Button */}
      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <View style={styles.dividerContainer}>
        <View style={styles.line} />
        <Text style={styles.orText}>or</Text>
        <View style={styles.line} />
      </View>

      {/* Google Login Button */}
     <View style={styles.btns}>
      <TouchableOpacity style={styles.googleButton} onPress={handleGoogleLogin}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Image
            source={{ uri: "https://img.icons8.com/color/48/google-logo.png" }}
            style={styles.googleIcon}
          />
          <Text style={styles.googleText}>Login with Google</Text>
        </View>
      </TouchableOpacity>

      {/* Apple Login Button */}
      <TouchableOpacity style={styles.appleButton} onPress={handleAppleLogin}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Image
            source={{
              uri: "https://img.icons8.com/ios-filled/50/ffffff/mac-os.png",
            }}
            style={styles.appleIcon}
          />
          <Text style={styles.appleText}>Login with Apple</Text>
        </View>
      </TouchableOpacity>
      </View>

      {/* Register Link */}
      <View style={styles.registerContainer}>
        <Text style={styles.normalText}>Don’t have an account? </Text>
        <TouchableOpacity onPress={() => router.push("/createAccount")}>
          <Text style={styles.registerText}>Register</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  backButton: {
    position: "absolute",
    top: 15,
    left: 14,
    // padding: 10,
    // backgroundColor: "#333",
    // borderRadius: 8,
  },
  backText: {
    color: "#fff",
    fontSize: 45,
  },
  texts:{
    marginBottom:20
  },
  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
   text:{
    color: "#cbcacaff",
    fontSize: 16,
    marginTop:15,
    marginBottom: 16,
  },
  input: {
    backgroundColor: "#1e1e1e",
    borderRadius: 8,
    padding: 14,
    color: "#fff",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#333",
  },
  loginButton: {
     backgroundColor: "#8c7ff8",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#333",
  },
  orText: {
    color: "#aaa",
    marginHorizontal: 10,
  },
  btns:{
    gap:13
  },
  loginText: {
    color: "#fff", 
    fontSize: 18, fontWeight: "600" },

  googleButton: {
    borderWidth: 2,
    alignItems: "center",
    backgroundColor: "#000",
    borderColor: "#8c7ff8",
    paddingVertical: 14,
    borderRadius: 8,
    marginBottom: 15,
  },
  googleText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 10,
  },
  googleIcon: { width: 24, height: 24 },

  appleButton: {
    borderWidth: 2,
    alignItems: "center",
    backgroundColor: "#000",
    borderColor: "#8c7ff8",
    paddingVertical: 14,
    borderRadius: 8,
    marginBottom: 30,
  },
  appleText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 10,
  },
  appleIcon: { width: 24, height: 24, tintColor: "#fff" },

  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,

  },
  normalText: { color: "#bbb", fontSize: 16 },
  registerText: { color: "#8c7ff8", fontSize: 16, fontWeight: "600" },
});
