import { signUpWithEmail } from "@/utils/auth";
import { Ionicons } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  ImageBackground,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export default function SignupScreen() {
  const [fontsLoaded] = useFonts({
    Micro5: require("../assets/fonts/Micro5-Regular.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const handleSignUp = async () => {
    setErrorMessage("");
    if (
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim() ||
      !username.trim()
    ) {
      setErrorMessage("Please fill in all the fields");
      return;
    }
    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters");
      return;
    }
    if (!email.includes("@")) {
      setErrorMessage("Please enter a valid email");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match");
      return;
    }
    setIsLoading(true);
    try {
      const result = await signUpWithEmail(email.trim(), password, username.trim());

      if (result.success) {
        console.log("Signup successful");
        router.replace("/(tabs)");
      } else {
        setErrorMessage(result.error || "Signup failed");
      }
    } catch (error) {
      setErrorMessage("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
        keyboardDismissMode="on-drag"
        contentContainerStyle={styles.contentContainer}
      >
        <ImageBackground
          source={require("../assets/images/signupbackground.jpg")}
          style={styles.background}
        >
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Join FIT Express</Text>
          </View>
          <View style={styles.formContainer}>
            <View style={styles.inputContainer}>
              <Ionicons name="person" size={24} color="#1a2642" />
              <TextInput
                value={username}
                onChangeText={setUsername}
                placeholder="Username"
                placeholderTextColor="#666"
                autoCapitalize="none"
                style={styles.input}
              ></TextInput>
            </View>
            <View style={styles.inputContainer}>
              <Ionicons name="mail" size={24} color="#1a2642" />
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Email"
                placeholderTextColor="#666"
                autoCapitalize="none"
                style={styles.input}
                keyboardType="email-address"
              ></TextInput>
            </View>
            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed" size={24} color="#1a2642" />
              <TextInput
                placeholder="Password"
                placeholderTextColor="#666"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                style={styles.input}
              ></TextInput>
            </View>
            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed" size={24} color="#1a2642" />
              <TextInput
                placeholder="Confirm Password"
                placeholderTextColor="#666"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                style={styles.input}
              ></TextInput>
            </View>
            {errorMessage ? (
              <Text style={styles.errorText}>{errorMessage}</Text>
            ) : null}
            <View style={{ marginTop: 20, alignItems: "center" }}>
              <TouchableOpacity
                style={[styles.button, isLoading && styles.buttonDisabled]}
                onPress={handleSignUp}
                disabled={isLoading}
              >
                {isLoading ? (
                  <View style={styles.loadingContainer}>
                    <ActivityIndicator size="small" color="#ffffff" />
                    <Text style={[styles.buttonText, { marginLeft: 10 }]}>
                      Creating account...
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.buttonText}>Sign up</Text>
                )}
              </TouchableOpacity>
              <View style={styles.lineBreakContainer}>
                <View style={styles.line} />
                <Text style={styles.text}>or</Text>
                <View style={styles.line} />
              </View>
              <TouchableOpacity
                style={styles.button2}
                onPress={() => router.push("/login")}
                disabled={isLoading}
              >
                <Ionicons name="log-in" size={20} color="#1a2642" />
                <Text style={styles.buttonText2}>Log in</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>
      </ScrollView>
    </TouchableWithoutFeedback>
  );
}

const { height } = Dimensions.get("window");

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    backgroundColor: "#010821",
  },
  title: {
    color: "black",
    fontFamily: "Micro5",
    fontSize: 36,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  input: {
    borderColor: "#2a3652",
    borderRadius: 5,
    padding: 15,
    color: "#1a2642",
    fontSize: 16,
  },

  linkText: {
    color: "#4dd0e1",
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
  },
  errorText: {
    color: "#ff4444",
    textAlign: "center",
    marginTop: 5,
    fontSize: 14,
  },
  contentContainer: {
    justifyContent: "center",
    flex: 1,
  },
  titleContainer: {
    position: "absolute",
    top: height * 0.225,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  formContainer: {
    width: "80%",
    top: height * 0.15,
  },
  button: {
    backgroundColor: "#1a2642",
    padding: 12,
    borderRadius: 12,
    width: "90%",
    marginTop: 10,
    alignItems: "center",
    alignSelf: "center",
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  button2: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#1a2642",
    padding: 12,
    width: "90%",
    alignSelf: "center",
    borderRadius: 12,
    alignItems: "center",
    flexDirection: "row",
    alignContent: "center",
    justifyContent: "center",
    gap: 10,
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
  lineBreakContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 16,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#1a2642",
  },
  text: {
    marginHorizontal: 10,
    color: "#1a2642",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderTopColor: "transparent",
    borderColor: "#2a3652",
    borderRadius: 5,
    paddingTop: 10,
    paddingBottom: 5,
  },
});
