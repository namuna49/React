import React, { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const isLoggedIn = !!token;

 
  const verifyUser = async () => {
    const URL = "https://api.durlavparajuli.com.np/api/auth/user";
    try {
      const response = await fetch(URL, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data?.userData);
      } else {
        console.error("Failed to verify user:", response.statusText);
        logout();
      }
    } catch (error) {
      console.error("Error verifying user:", error);
      logout();
    }
  };

 
  const login = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
    navigate("/"); 
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
    navigate("/login"); 
  };

 
  useEffect(() => {
    if (token) {
      verifyUser();
    }
  }, [token]);

  return (
    <AuthContext.Provider
      value={{ isLoggedIn, user, login, logout, setToken, token }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
