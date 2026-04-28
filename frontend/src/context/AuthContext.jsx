import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import api, { setAuthToken } from "../utils/api";

const AuthContext = createContext(null);
const STORAGE_KEY = "mernmarket_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const cached = localStorage.getItem(STORAGE_KEY);
    return cached ? JSON.parse(cached) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setAuthToken(user?.token);
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const hydrateProfile = async () => {
    if (!user?.token) return;

    try {
      setLoading(true);
      const { data } = await api.get("/auth/me");
      setUser((current) => ({ ...current, ...data, token: current.token }));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    hydrateProfile();
  }, []);

  const login = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", payload);
      setUser(data);
      toast.success("Welcome back");
      return data;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", payload);
      setUser(data);
      toast.success("Account created");
      return data;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    toast.success("Signed out");
  };

  const updateProfile = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.put("/auth/profile", payload);
      setUser((current) => ({ ...current, ...data, token: current.token }));
      toast.success("Profile updated");
      return data;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateProfile,
        setUser,
        hydrateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
