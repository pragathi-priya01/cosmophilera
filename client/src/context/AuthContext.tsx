import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "../api/axios";

interface User {
  _id: string;
  name: string;
  email: string;
  purpose: "Travel" | "Study abroad" | "Work" | "Business";
  interests: string[];
  savedCountries?: any[];
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (
    email: string,
    password: string,
  ) => Promise<{ success: boolean; message?: string }>;
  register: (
    name: string,
    email: string,
    password: string,
    purpose: string,
    interests: string[],
  ) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  updateUserPreferences: (
    purpose: string,
    interests: string[],
  ) => Promise<boolean>;
  toggleSaveCountry: (countryId: string) => Promise<boolean>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Set default axios base URL for backend API calls
const API_URL = "https://cosmophilera-server.onrender.com/api";
axios.defaults.baseURL = API_URL;

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Set Authorization header for axial calls
  const setAxiosHeader = (jwtToken: string | null) => {
    if (jwtToken) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${jwtToken}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
  };

  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem("cosmophilera_token");
      const storedUser = localStorage.getItem("cosmophilera_user");

      if (storedToken && storedUser) {
        try {
          // Pre-populate state for fast initial page load
          setToken(storedToken);
          setAxiosHeader(storedToken);
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);

          // Verify token against backend server and retrieve fresh profile
          const res = await axios.get("/auth/profile", {
            timeout: 5000, // Explicitly timeout auth check after 5 seconds
            headers: {
              Authorization: `Bearer ${storedToken}`,
            },
          });

          if (res.data.success) {
            setUser(res.data.user);
            localStorage.setItem(
              "cosmophilera_user",
              JSON.stringify(res.data.user),
            );
          }
        } catch (error: any) {
          console.error(
            "Authentication initialization verification failed:",
            error,
          );

          // Clear credentials on invalid token (401 Unauthorized) or corrupt JSON format
          const isInvalidToken =
            error instanceof SyntaxError || error.response?.status === 401;
          if (isInvalidToken) {
            localStorage.removeItem("cosmophilera_token");
            localStorage.removeItem("cosmophilera_user");
            setToken(null);
            setUser(null);
            setAxiosHeader(null);
          }
          // Network errors or server crashes (500) do not force logout, keeping local cache
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      const res = await axios.post("/auth/login", { email, password });

      if (res.data.success) {
        const { token: jwtToken, user: userData } = res.data;

        localStorage.setItem("cosmophilera_token", jwtToken);
        localStorage.setItem("cosmophilera_user", JSON.stringify(userData));

        setToken(jwtToken);
        setUser(userData);
        setAxiosHeader(jwtToken);
        setLoading(false);
        return { success: true };
      }
      setLoading(false);
      return { success: false, message: res.data.message || "Login failed" };
    } catch (error: any) {
      setLoading(false);
      return {
        success: false,
        message: error.response?.data?.message || "Server error during login",
      };
    }
  };

  const register = async (
    name: string,
    email: string,
    password: string,
    purpose: string,
    interests: string[],
  ) => {
    try {
      setLoading(true);
      const res = await axios.post("/auth/register", {
        name,
        email,
        password,
        purpose,
        interests,
      });

      if (res.data.success) {
        const { token: jwtToken, user: userData } = res.data;

        localStorage.setItem("cosmophilera_token", jwtToken);
        localStorage.setItem("cosmophilera_user", JSON.stringify(userData));

        setToken(jwtToken);
        setUser(userData);
        setAxiosHeader(jwtToken);
        setLoading(false);
        return { success: true };
      }
      setLoading(false);
      return {
        success: false,
        message: res.data.message || "Registration failed",
      };
    } catch (error: any) {
      setLoading(false);
      return {
        success: false,
        message:
          error.response?.data?.message || "Server error during registration",
      };
    }
  };

  const logout = () => {
    localStorage.removeItem("cosmophilera_token");
    localStorage.removeItem("cosmophilera_user");
    setToken(null);
    setUser(null);
    setAxiosHeader(null);
  };

  const refreshProfile = async () => {
    try {
      const res = await axios.get("/auth/profile");
      if (res.data.success) {
        setUser(res.data.user);
        localStorage.setItem(
          "cosmophilera_user",
          JSON.stringify(res.data.user),
        );
      }
    } catch (error) {
      console.error("Error refreshing profile:", error);
    }
  };

  const updateUserPreferences = async (
    purpose: string,
    interests: string[],
  ) => {
    try {
      const res = await axios.put("/auth/profile", { purpose, interests });
      if (res.data.success) {
        setUser(res.data.user);
        localStorage.setItem(
          "cosmophilera_user",
          JSON.stringify(res.data.user),
        );
        return true;
      }
      return false;
    } catch (error) {
      console.error("Error updating profile preferences:", error);
      return false;
    }
  };

  const toggleSaveCountry = async (countryId: string) => {
    try {
      const res = await axios.post(`/auth/save-country/${countryId}`);
      if (res.data.success) {
        await refreshProfile();
        return true;
      }
      return false;
    } catch (error) {
      console.error("Error toggling save country:", error);
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        updateUserPreferences,
        toggleSaveCountry,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
