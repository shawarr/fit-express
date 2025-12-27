import { initializeApp } from "firebase/app";
import {
  getAuth,
  initializeAuth,
  Auth,
  //@ts-ignore - React Native persistence
  getReactNativePersistence
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBsyDXbjGlbRdnSsVjTGyPlLr_mVfluYhk",
  authDomain: "fit-express-asu.firebaseapp.com",
  projectId: "fit-express-asu",
  storageBucket: "fit-express-asu.firebasestorage.app",
  messagingSenderId: "613525486848",
  appId: "1:613525486848:web:4a5caa52d8ca348e5607e5",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with persistence
let auth: Auth;
try {
  // Try to use React Native persistence
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  // Fallback to default auth if already initialized
  auth = getAuth(app);
}

export { auth };
