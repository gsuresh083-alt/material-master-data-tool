import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type Auth,
  type User
} from "firebase/auth";
import { getFirebaseApp, isFirebaseConfigured } from "./firebase";

export type { User };

let auth: Auth | null = null;

/** Auth is active only when Firebase is configured; local mode needs no login. */
export const isAuthEnabled = isFirebaseConfigured;

export function getAuthInstance(): Auth | null {
  const app = getFirebaseApp();
  if (!app) return null;
  if (!auth) auth = getAuth(app);
  return auth;
}

export function watchAuth(callback: (user: User | null) => void): () => void {
  const instance = getAuthInstance();
  if (!instance) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(instance, callback);
}

export async function signInWithEmail(email: string, password: string): Promise<void> {
  await signInWithEmailAndPassword(getAuthInstance()!, email, password);
}

export async function signUpWithEmail(email: string, password: string): Promise<void> {
  await createUserWithEmailAndPassword(getAuthInstance()!, email, password);
}

export async function signInWithGoogle(): Promise<void> {
  await signInWithPopup(getAuthInstance()!, new GoogleAuthProvider());
}

export async function signOutUser(): Promise<void> {
  await signOut(getAuthInstance()!);
}

/** Map Firebase auth error codes to operator-friendly messages. */
export function authErrorMessage(error: unknown): string {
  const code = (error as { code?: string })?.code ?? "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password.";
    case "auth/email-already-in-use":
      return "An account with this email already exists — sign in instead.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/invalid-email":
      return "Enter a valid email address.";
    case "auth/too-many-requests":
      return "Too many attempts — wait a moment and try again.";
    case "auth/operation-not-allowed":
      return "This sign-in method is not enabled. In Firebase Console, open Authentication → Sign-in method and enable it.";
    case "auth/popup-closed-by-user":
      return "Google sign-in was cancelled.";
    case "auth/network-request-failed":
      return "Network error — check your connection.";
    default:
      return "Sign-in failed. Please try again.";
  }
}
