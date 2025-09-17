import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const steps = [
  {
    image: require("../assets/images/onboard.png"),
    title: "Hello My tasks",
    para: "You can easily manage all of your daily tasks in DoMe for free",
  },
  {
    image: require("../assets/images/Frame.png"),
    title: "Create daily routine",
    para: "In Uptodo you can create your personalized routine to stay productive",
  },
  {
    image: require("../assets/images/Group.png"),
    title: "Organize your tasks",
    para: "You can organize your daily tasks by adding your tasks into categories",
  },
];

export default function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (step < steps.length - 1) {
      console.log("step =",step?.lenght);
      
      setStep(step + 1);
    } else {
        router.replace("/startScreen"); // ✅ go to startScreen
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };
 
  return (
    <View style={styles.container}>
      {/* SKIP */}
      <TouchableOpacity
        style={styles.skipButton}
        onPress={() => router.replace("/startScreen")}
      >
        <Text style={styles.skipText}>SKIP</Text>
      </TouchableOpacity>

      {/* IMAGE */}
      <Image
        source={steps[step].image}
        style={styles.image}
        resizeMode="contain"
      />

      {/* TITLE + PARA */}
      <Text style={styles.title}>{steps[step].title}</Text>
      <Text style={styles.para}>{steps[step].para}</Text>

      {/* NEXT */}
      <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
        <Text style={styles.nextText}>
          {step === steps.length - 1 ? "GET STARTED" : "NEXT ➝"}
        </Text>
      </TouchableOpacity>

      {/* BACK */}
      {step > 0 && (
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backText}>BACK</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
    paddingHorizontal: 20,
  },
  image: {
    width: 250,
    height: 250,
    marginBottom: 20,
  },
  para: {
    fontSize: 17,
    fontWeight: "400",
    textAlign: "center",
    color: "#d4d4d4",
    paddingTop: 15,
  },
  title: {
    fontSize: 32,
    fontWeight: "500",
    marginBottom: 12,
    color: "#d4d4d4",
  },
  nextButton: {
    position: "absolute",
    bottom: 70,
    right: 30,
    backgroundColor: "#8c7ff8",
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 6,
  },
  nextText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  skipButton: {
    position: "absolute",
    top: 66,
    left: 30,
    padding: 10,
  },
  skipText: {
    color: "#747474",
    fontSize: 20,
    fontWeight: "400",
  },
  backButton: {
    position: "absolute",
    bottom: 66,
    left: 30,
    padding: 10,
  },
  backText: {
    color: "#747474",
    fontSize: 20,
    fontWeight: "400",
  },
});
