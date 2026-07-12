import { collection, doc, getDoc, getDocs, limit, query, setDoc, updateDoc } from "firebase/firestore";
import type { Role, UserProfile } from "../types";
import { getDb } from "./firebase";
import type { User } from "./auth";

/**
 * User profile / role management (Firestore `users` collection, keyed by auth UID).
 * The very first account to register becomes admin; everyone after starts as
 * cataloguer until an admin promotes them. (Phase 2: enforced client-side and
 * by rules; a Cloud Function can harden first-admin assignment later.)
 */

export async function ensureUserProfile(user: User): Promise<UserProfile> {
  const db = getDb();
  if (!db) throw new Error("Firestore not configured");

  const ref = doc(db, "users", user.uid);
  const existing = await getDoc(ref);
  if (existing.exists()) return existing.data() as UserProfile;

  const anyUser = await getDocs(query(collection(db, "users"), limit(1)));
  const role: Role = anyUser.empty ? "admin" : "cataloguer";

  const profile: UserProfile = {
    uid: user.uid,
    email: user.email ?? "",
    role,
    createdAt: new Date().toISOString()
  };
  await setDoc(ref, profile);
  return profile;
}

export async function fetchAllUsers(): Promise<UserProfile[]> {
  const db = getDb();
  if (!db) return [];
  const snap = await getDocs(collection(db, "users"));
  return snap.docs.map((d) => d.data() as UserProfile).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function updateUserRole(uid: string, role: Role): Promise<void> {
  const db = getDb();
  if (!db) return;
  await updateDoc(doc(db, "users", uid), { role });
}

export async function clearMustChangePassword(uid: string): Promise<void> {
  const db = getDb();
  if (!db) return;
  await updateDoc(doc(db, "users", uid), { mustChangePassword: false });
}
