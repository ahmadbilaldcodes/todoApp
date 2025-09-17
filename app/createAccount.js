import { useNavigation } from "@react-navigation/native";
import { router } from "expo-router";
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

export default function RegisterScreen() {
  const navigation = useNavigation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = () => {
    if (!username || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }
    if (password.length < 8) {
      Alert.alert("Error", "Password must be at least 8 characters");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }
    Alert.alert("Success", "Account created!");
    navigation.replace("login");
  };

  return (
    <View style={styles.container}>

       <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.backText}>↩</Text>
            </TouchableOpacity>

             <TouchableOpacity>

      <Text style={styles.title}>Register</Text>
      </TouchableOpacity>

      {/* Username */}
      <Text style={styles.text}>username</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your Username"
        placeholderTextColor="#aaa"
        value={username}
        onChangeText={setUsername}
      />

      {/* Password */}
      <Text style={styles.text}>Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#aaa"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* Confirm Password */}
      <Text style={styles.text}>Confirm Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Confirm Password"
        placeholderTextColor="#aaa"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      {/* Register button */}
      <TouchableOpacity style={styles.registerBtn} 
      onPress={()=> router.push("./taskHome")}>
        <Text style={styles.registerText}>Register</Text>
      </TouchableOpacity>

      {/* Divider */}
      <View style={styles.dividerContainer}>
        <View style={styles.line} />
        <Text style={styles.orText}>or</Text>
        <View style={styles.line} />
      </View>

      {/* Google Register */}
      <TouchableOpacity style={[styles.socialBtn, styles.appleBtn]}>
        <Image
          source={{ uri: "https://img.icons8.com/color/48/google-logo.png" }}
          style={styles.icon}
        />
        <Text style={styles.socialText}>Register with Google</Text>
      </TouchableOpacity>

      {/* Apple Register */}
      <TouchableOpacity style={[styles.socialBtn, styles.appleBtn]}>
        <Image
          source={{ uri: "https://img.icons8.com/ios-filled/50/ffffff/mac-os.png" }}
          style={[styles.icon, { tintColor: "#fff" }]}
        />
        <Text style={[styles.socialText, { color: "#fff" }]}>
          Register with Apple
        </Text>
      </TouchableOpacity>

      {/* Already have account */}
      <TouchableOpacity
        style={styles.footer}
        onPress={() => router.push("./taskHome")}
      >
        <Text style={styles.footerText}>
          Already have an account? <Text style={styles.loginLink}>Login</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 20,
    justifyContent: "center",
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
    fontSize: 50,
  },
  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 25,
  },
  text:{
    color: "#cbcacaff",
    fontSize: 16,
    marginBottom: 16,
  },
  input: {
    backgroundColor: "#1e1e1e",
    borderRadius: 8,
    padding: 14,
    color: "#fff",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#333",
  },
  registerBtn: {
    backgroundColor: "#8c7ff8",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  registerText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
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
  socialBtn: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#444",
    borderRadius: 8,
    paddingVertical: 12,
    justifyContent: "center",
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  appleBtn: {
   borderWidth: 2,
   backgroundColor:'#000000ff',
   borderColor: "#8c7ff8",
//    paddingVertical: 14,
   borderRadius: 8,
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  socialText: {
    fontSize: 15,
    color: "#ffffffff",
  },
  footer: {
    marginTop: 10,
    alignItems: "center",
  },
  footerText: {
    color: "#aaa",
  },
  loginLink: {
    color: "#8c7ff8",
    fontWeight: "600",
  },
}
);