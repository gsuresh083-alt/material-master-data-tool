import { deleteApp, initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signOut } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { firebaseConfig, getDb } from "./firebase";
import { getAuthInstance } from "./auth";
import type { Role, UserProfile } from "../types";

/**
 * Admin-provisioned user creation. Uses a secondary, uniquely-named Firebase
 * App instance so `createUserWithEmailAndPassword` doesn't sign the current
 * admin out (the Firebase JS SDK signs in as the newly created user on the
 * app instance it was called against).
 */

const PASSWORD_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%";

export function generateTempPassword(length = 12): string {
  const bytes = new Uint32Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (n) => PASSWORD_CHARS[n % PASSWORD_CHARS.length]).join("");
}

export interface CreateUserResult {
  profile: UserProfile;
  tempPassword: string;
  emailSent: boolean;
  emailError?: string;
}

export async function createUserByAdmin(email: string, role: Role, createdBy: string): Promise<CreateUserResult> {
  const tempPassword = generateTempPassword();
  const secondaryApp = initializeApp(firebaseConfig, `admin-create-${Date.now()}`);
  const secondaryAuth = getAuth(secondaryApp);
  let uid: string;
  try {
    const cred = await createUserWithEmailAndPassword(secondaryAuth, email, tempPassword);
    uid = cred.user.uid;
    await signOut(secondaryAuth);
  } finally {
    await deleteApp(secondaryApp);
  }

  const db = getDb();
  if (!db) throw new Error("Firestore not configured");

  const profile: UserProfile = {
    uid,
    email,
    role,
    createdAt: new Date().toISOString(),
    createdBy,
    mustChangePassword: true
  };
  await setDoc(doc(db, "users", uid), profile);

  const { sent, error } = await sendCredentialsEmail(email, tempPassword);
  return { profile, tempPassword, emailSent: sent, emailError: error };
}

async function sendCredentialsEmail(email: string, tempPassword: string): Promise<{ sent: boolean; error?: string }> {
  try {
    const auth = getAuthInstance();
    const idToken = await auth?.currentUser?.getIdToken();
    if (!idToken) return { sent: false, error: "Not signed in" };

    const res = await fetch("/.netlify/functions/send-credentials-email", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
      body: JSON.stringify({ email, tempPassword })
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}) as { error?: string });
      return { sent: false, error: body.error ?? `Request failed (${res.status})` };
    }
    return { sent: true };
  } catch (err) {
    return { sent: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}
