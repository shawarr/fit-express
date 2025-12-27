import { useRouter } from "expo-router";
import { useEffect } from "react";
import { isAuthenticated } from "../utils/auth";
import SplashScreen from "./SplashScreen";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(async () => {
      const authenticated = await isAuthenticated();

      if (authenticated) {
        router.replace("/(tabs)");
      } else {
        router.replace("/AuthGate");
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return <SplashScreen />;
}
