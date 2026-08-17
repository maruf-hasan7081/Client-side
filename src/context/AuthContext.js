"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, firebaseConfigured } from "@/lib/firebase";
import { API_URL } from "@/lib/api";

const AuthContext = createContext(null);

async function createApplicationJwt(user) {
  const firebaseToken = await user.getIdToken(true);
  const response = await fetch(`${API_URL}/jwt`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ firebaseToken }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Could not create JWT");
  localStorage.setItem("ideavault-token", data.token);
  return data.token;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileVersion, setProfileVersion] = useState(0);

  useEffect(() => {
    if (!firebaseConfigured || !auth) {
      setLoading(false);
      return;
    }

    return onAuthStateChanged(auth, async (currentUser) => {
      setLoading(true);
      if (!currentUser) {
        localStorage.removeItem("ideavault-token");
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        await createApplicationJwt(currentUser);
        setUser(currentUser);
      } catch (error) {
        console.error(error);
        localStorage.removeItem("ideavault-token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    });
  }, []);

  function refreshProfile() {
    setProfileVersion((value) => value + 1);
  }

  async function logout() {
    if (auth) await signOut(auth);
    localStorage.removeItem("ideavault-token");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, logout, exchangeJwt: createApplicationJwt, refreshProfile, profileVersion }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
