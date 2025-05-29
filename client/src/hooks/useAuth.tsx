import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { apiRequest } from "@/lib/queryClient";

interface AuthContextType {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  checkAuth: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = () => {
    setIsAuthenticated(true);
    localStorage.setItem("admin_authenticated", "true");
  };

  const logout = async () => {
    try {
      await apiRequest("POST", "/api/auth/logout", {});
    } catch (error) {
      console.error("Logout error:", error);
    }
    setIsAuthenticated(false);
    localStorage.removeItem("admin_authenticated");
  };

  const checkAuth = async (): Promise<boolean> => {
    try {
      await apiRequest("GET", "/api/auth/check", {});
      setIsAuthenticated(true);
      return true;
    } catch (error) {
      setIsAuthenticated(false);
      localStorage.removeItem("admin_authenticated");
      return false;
    }
  };

  useEffect(() => {
    const storedAuth = localStorage.getItem("admin_authenticated");
    if (storedAuth === "true") {
      checkAuth();
    }
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}