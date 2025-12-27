import { useFonts } from "expo-font";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { isAuthenticated } from "../utils/auth";

export default function AuthGate() {
  const router = useRouter();
  const [fontsLoaded] = useFonts({
    Micro5: require("../assets/fonts/Micro5-Regular.ttf"),
  });
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const authenticated = await isAuthenticated();
    if (authenticated) {
      router.replace("/(tabs)");
    } else {
      setCheckingAuth(false);
    }
  };

  if (!fontsLoaded || checkingAuth) {
    return null;
  }

  return (
    <ImageBackground
      source={require("../assets/images/authgate.jpg")}
      style={styles.background}
    >
      <View style={styles.imageContainer}>
        <Image
          source={require("../assets/images/authgatelogo.png")}
          style={{ width: 100, height: 100, alignSelf: "center" }}
        />
        <Text style={styles.title}>FIT Express</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.buttonText}>Log in</Text>
        </TouchableOpacity>
        <View style={styles.lineBreak} />

        <TouchableOpacity
          style={styles.button2}
          onPress={() => router.push("/signup")}
        >
          <Text style={styles.buttonText2}>Sign up</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    marginTop: 20,
    color: "#ffffff",
    fontFamily: "Micro5",
    fontSize: 32,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 40, // ← Distance from bottom
    left: 45,
    right: 45,
    gap: 15, // ← Space between buttons
  },
  button: {
    backgroundColor: "#1a2642",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
  },
  button2: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#1a2642",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonText2: {
    color: "#1a2642",
    fontSize: 16,
    fontWeight: "bold",
  },
  lineBreak: {
    color: "#1a2642",
    borderColor: "black",
    borderWidth: 0.5,
    width: "80%",
    alignSelf: "center",
  },
});
