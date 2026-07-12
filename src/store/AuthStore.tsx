import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { isAuthEnabled, watchAuth, type User } from "../services/auth";
import { ensureUserProfile } from "../services/userProfile";
import type { Role, UserProfile } from "../types";

interface AuthContextValue {
  /** False in pure local-storage mode — the app then runs without a login. */
  enabled: boolean;
  user: User | null;
  profile: UserProfile | null;
  /** Effective role. Local mode acts as admin (single-operator prototype). */
  role: Role;
  loading: boolean;
  /** Re-fetches the current user's Firestore profile (e.g. after clearing mustChangePassword). */
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  enabled: false,
  user: null,
  profile: null,
  role: "admin",
  loading: false,
  refreshProfile: async () => {}
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(isAuthEnabled);

  useEffect(() => {
    if (!isAuthEnabled) return;
    return watchAuth((next) => {
      setUser(next);
      if (!next) {
        setProfile(null);
        setLoading(false);
        return;
      }
      ensureUserProfile(next)
        .then(setProfile)
        .catch((error) => {
          console.error("Failed to load user profile:", error);
          // Fall back to least privilege if the profile cannot be loaded.
          setProfile({ uid: next.uid, email: next.email ?? "", role: "cataloguer", createdAt: new Date().toISOString() });
        })
        .finally(() => setLoading(false));
    });
  }, []);

  const role: Role = isAuthEnabled ? (profile?.role ?? "cataloguer") : "admin";

  const refreshProfile = async () => {
    if (!user) return;
    try {
      setProfile(await ensureUserProfile(user));
    } catch (error) {
      console.error("Failed to refresh user profile:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ enabled: isAuthEnabled, user, profile, role, loading, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
