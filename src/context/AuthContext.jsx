import { createContext, useContext, useEffect, useState } from "react";
import { fetchMe, loginUser, logoutUser, registerUser, isLoggedIn } from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      if (isLoggedIn()) {
        try {
          const me = await fetchMe();
          setUser(me);
        } catch {
          logoutUser();
        }
      }
      setLoading(false);
    })();
  }, []);

  const login = async (email, password) => {
    const me = await loginUser({ email, password });
    setUser(me);
    return me;
  };

  const register = async (name, email, password, phone = "") => {
    const created = await registerUser({ name, email, password, phone });
    setUser(created);
    return created;
  };

  const logout = () => {
    logoutUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
