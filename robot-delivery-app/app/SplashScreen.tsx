import { useFonts } from "expo-font";
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function SplashScreen() {
  const [fontsLoaded] = useFonts({
    Micro5: require("../assets/fonts/Micro5-Regular.ttf"),
  });
  if (!fontsLoaded) {
    return null;
  }
  return (
    <ImageBackground
      source={require("../assets/images/splash.jpg")}
      style={styles.background}
    >
      <View style={styles.imageContainer}>
        <Image
          source={require("../assets/images/logo.png")}
          style={{ width: 100, height: 100 }}
        ></Image>
        <Text style={styles.title}>FIT Express</Text>
      </View>
      <View>
        <ActivityIndicator size="large" color="#ffffff" />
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
    borderRadius: 10,
    marginBottom: 30,
  },
  title: {
    marginTop: 20,
    color: "#ffffff",
    fontFamily: "Micro5",
    fontSize: 32,
  },
});
