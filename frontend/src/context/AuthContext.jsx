import { createContext, useContext, useState, useCallback } from "react";
import { authApi } from "../api/authApi";
import api from "../api/axiosInstance";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // ─── Persist user + tokens ────────────────────────────────────────────────
  const persistSession = useCallback((userData, access, refresh) => {
    localStorage.setItem("access_token", access);
    localStorage.setItem("refresh_token", refresh || "");
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  }, []);

  // ─── Login ────────────────────────────────────────────────────────────────
  // SimpleJWT /login/ returns { access, refresh } only — no user object.
  // So after getting the token we fetch /users/me/ to get role, phone, id.
  const login = useCallback(async (credentials) => {
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await authApi.login(credentials);
      const { access, refresh } = data;

      // Temporarily store token so the /me/ call can authenticate
      localStorage.setItem("access_token", access);

      // Fetch full user profile (includes role, phone, id)
      const meRes = await api.get("/users/me/");
      const userData = meRes.data; // { id, username, role, phone }

      persistSession(userData, access, refresh);
      return { success: true };
    } catch (err) {
      localStorage.removeItem("access_token");
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.non_field_errors?.[0] ||
        "Invalid credentials. Please try again.";
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setIsLoading(false);
    }
  }, [persistSession]);

  // ─── Signup ───────────────────────────────────────────────────────────────
  // Fixed backend returns { user: {...}, access, refresh } on signup.
  // Use that directly — no second login call needed.
  const signup = useCallback(async (formData) => {
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await authApi.signup(formData);
      // data = { user: { id, username, role, phone }, access, refresh }
      const userData = data.user; // has role ✅
      persistSession(userData, data.access, data.refresh);
      return { success: true };
    } catch (err) {
      const errors = err.response?.data;
      let msg = "Signup failed. Please check your details.";
      if (errors) {
        const firstKey = Object.keys(errors)[0];
        const val = errors[firstKey];
        msg = Array.isArray(val) ? val[0] : String(val);
      }
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setIsLoading(false);
    }
  }, [persistSession]);

  // ─── Logout ───────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
    setUser(null);
    setError(null);
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const isAuthenticated = !!user && !!localStorage.getItem("access_token");

  return (
    <AuthContext.Provider
      value={{
        user,           // { id, username, role, phone }
        isLoading,
        error,
        isAuthenticated,
        login,
        signup,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
