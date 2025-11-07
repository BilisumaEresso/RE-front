// src/components/context/AuthContext.jsx
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);

  // Function to update auth state (can be called from components)
  const updateAuth = (userData) => {
    setAuth(userData);
  };

  // Logout function
  const logout = () => {
    window.localStorage.removeItem("blogData");
    window.localStorage.removeItem("rememberMe");
    setAuth(null);
    navigate("/welcome", { replace: true });
  };

  // Login function (if needed)
  const login = (userData, token) => {
    const blogData = { user: userData, token };
    window.localStorage.setItem("blogData", JSON.stringify(blogData));
    window.localStorage.setItem("rememberMe", "true");
    setAuth(userData);
  };

  useEffect(() => {
    const stringifyblogData = window.localStorage.getItem("blogData");
    // eslint-disable-next-line no-unused-vars
    const rememberMe = window.localStorage.getItem("rememberMe") === "true";

    if (stringifyblogData) {
      try {
        const blogData = JSON.parse(stringifyblogData);
        const user = blogData.user;
        setAuth(user);

        // Auto-redirect to home if user is authenticated and trying to access public routes
        if (user && isPublicRoute(location.pathname)) {
          navigate("/", { replace: true });
        }
      } catch (error) {
        console.error("Error parsing auth data:", error);
        window.localStorage.removeItem("blogData");
        setAuth(null);
      }
    }
    setLoading(false);
  }, [navigate, location]);

  // Check if current route is a public route (where authenticated users should be redirected from)
  const isPublicRoute = (pathname) => {
    const publicRoutes = ["/login", "/signup", "/auth", "/welcome"];
    return publicRoutes.includes(pathname);
  };

  const value = {
    auth,
    loading,
    isAuthenticated: !!auth,
    updateAuth,
    logout,
    login,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
