"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, firebaseConfigured } from "@/lib/firebase";
import { API_URL } from "@/lib/api";

const AuthContext = createContext(null);

async function exchangeJwt(user) {
  const firebaseToken = await user.getIdToken(true);
  const res = await fetch(`${API_URL}/jwt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ firebaseToken })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Could not create JWT");
  localStorage.setItem("ideavault-token", data.token);
  return data.token;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firebaseConfigured || !auth) { setLoading(false); return; }
    return onAuthStateChanged(auth, async (current) => {
      setUser(current);
      if (current) {
        try { await exchangeJwt(current); } catch (e) { console.error(e); }
      } else if (typeof window !== "undefined") localStorage.removeItem("ideavault-token");
      setLoading(false);
    });
  }, []);

  async function logout() {
    if (auth) await signOut(auth);
    localStorage.removeItem("ideavault-token");
  }

  return <AuthContext.Provider value={{ user, loading, logout, exchangeJwt }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
