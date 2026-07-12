import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { isAuthEnabled, watchAuth, type User } from "../services/auth";

interface AuthContextValue {
  /** False in pure local-storage mode — the app then runs without a login. */
  enabled: boolean;
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextValue>({ enabled: false, user: null, loading: false });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(isAuthEnabled);

  useEffect(() => {
    if (!isAuthEnabled) return;
    return watchAuth((next) => {
      setUser(next);
      setLoading(false);
    });
  }, []);

  return <AuthContext.Provider value={{ enabled: isAuthEnabled, user, loading }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
