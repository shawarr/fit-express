import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User,
} from "firebase/auth";
import { auth } from "./firebase";

// Sign up with email and password
export async function signUpWithEmail(
  email: string,
  password: string,
  username: string
): Promise<{ success: boolean; user?: User; error?: string }> {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    // Update display name
    if (userCredential.user) {
      await updateProfile(userCredential.user, {
        displayName: username,
      });
    }

    return { success: true, user: userCredential.user };
  } catch (error: any) {
    console.error("Signup error:", error);

    let errorMessage = "An error occurred during signup";

    switch (error.code) {
      case "auth/email-already-in-use":
        errorMessage = "This email is already registered";
        break;
      case "auth/invalid-email":
        errorMessage = "Invalid email address";
        break;
      case "auth/weak-password":
        errorMessage = "Password should be at least 6 characters";
        break;
      case "auth/network-request-failed":
        errorMessage = "Network error. Please check your connection";
        break;
      default:
        errorMessage = error.message || errorMessage;
    }

    return { success: false, error: errorMessage };
  }
}

// Sign in with email and password
export async function signInWithEmail(
  email: string,
  password: string
): Promise<{ success: boolean; user?: User; error?: string }> {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    return { success: true, user: userCredential.user };
  } catch (error: any) {
    console.error("Login error:", error);

    let errorMessage = "An error occurred during login";

    switch (error.code) {
      case "auth/invalid-credential":
      case "auth/user-not-found":
      case "auth/wrong-password":
        errorMessage = "Invalid email or password";
        break;
      case "auth/invalid-email":
        errorMessage = "Invalid email address";
        break;
      case "auth/user-disabled":
        errorMessage = "This account has been disabled";
        break;
      case "auth/network-request-failed":
        errorMessage = "Network error. Please check your connection";
        break;
      default:
        errorMessage = error.message || errorMessage;
    }

    return { success: false, error: errorMessage };
  }
}

// Sign out
export async function logout(): Promise<boolean> {
  try {
    await signOut(auth);
    return true;
  } catch (error) {
    console.error("Logout error:", error);
    return false;
  }
}

// Check if user is authenticated
export async function isAuthenticated(): Promise<boolean> {
  return new Promise((resolve) => {
    // onAuthStateChanged fires immediately with the cached user, then again when loaded from persistence
    // We need to wait a bit to ensure persistence has been checked
    const unsubscribe = auth.onAuthStateChanged((user) => {
      unsubscribe();
      resolve(!!user);
    });

    // Timeout fallback in case auth state never changes
    setTimeout(() => {
      unsubscribe();
      resolve(!!auth.currentUser);
    }, 3000);
  });
}

// Get current user
export function getCurrentUser(): User | null {
  return auth.currentUser;
}

// Get user ID
export function getUserId(): string | null {
  return auth.currentUser?.uid || null;
}

// Get username
export function getUsername(): string | null {
  return auth.currentUser?.displayName || null;
}

// Get email
export function getEmail(): string | null {
  return auth.currentUser?.email || null;
}

// Get auth token
export async function getToken(): Promise<string | null> {
  try {
    if (auth.currentUser) {
      return await auth.currentUser.getIdToken();
    }
    return null;
  } catch (error) {
    console.error("Error getting token:", error);
    return null;
  }
}
