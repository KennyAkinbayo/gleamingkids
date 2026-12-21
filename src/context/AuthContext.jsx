import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { apiRequest, subscribeToSessionExpiration } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionExpired, setSessionExpired] = useState(false);

  useEffect(() => {
    let active = true;

    const unsubscribe = subscribeToSessionExpiration(() => {
      if (!active) return;
      setUser(null);
      setSessionExpired(true);
    });

    async function checkSession() {
      try {
        const result = await apiRequest("/auth/me");
        if (active) setUser(result.data);
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    }

    checkSession();
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading, sessionExpired }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
