import { createContext, useState, useContext } from "react";

const AuthContext = createContext(null);

const API_URL = "http://127.0.0.1:8000/api/";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null,
  );

  // ✅ SIGNUP API
  async function signUp(email, password) {
    const res = await fetch(API_URL + "auth/signup/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      return { success: false, error: data.error };
    }

    return { success: true };
  }

  // ✅ LOGIN API
  async function login(email, password) {
    const res = await fetch(API_URL + "auth/login/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      return { success: false, error: data.error };
    }

    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);

    return { success: true };
  }

  function logout() {
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ signUp, login, logout, user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
