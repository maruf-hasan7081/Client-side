"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { toast } from "sonner";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { auth, firebaseConfigured } from "@/lib/firebase";

function getAuthErrorMessage(error) {
  const code = error?.code;
  if (code === "auth/unauthorized-domain") {
    return "Firebase Auth e localhost authorized domain hisebe add kora nei.";
  }
  if (code === "auth/operation-not-allowed") {
    return "Firebase Console e ei sign-in provider enable kora nei.";
  }
  if (code === "auth/popup-closed-by-user") {
    return "Google login popup close kora hoyeche.";
  }
  if (code === "auth/popup-blocked") {
    return "Browser Google login popup block koreche.";
  }
  return error?.message || "Login failed.";
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoadingSpinner label="Opening login..." />}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const { exchangeJwt } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  async function finishLogin(firebaseUser) {
    await exchangeJwt(firebaseUser);
    await apiFetch("/users", {
      method: "POST",
      body: JSON.stringify({
        email: firebaseUser.email,
        name: firebaseUser.displayName || "IdeaVault User",
        photoURL: firebaseUser.photoURL || "",
      }),
    });
    router.replace(redirect);
  }

  async function handleEmailLogin(event) {
    event.preventDefault();
    if (!firebaseConfigured) return toast.error("Firebase configuration is missing.");
    setBusy(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      await finishLogin(result.user);
    } catch (error) {
      toast.error(getAuthErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogleLogin() {
    if (!firebaseConfigured) return toast.error("Firebase configuration is missing.");
    setBusy(true);
    try {
      const result = await signInWithPopup(auth, new GoogleAuthProvider());
      await finishLogin(result.user);
    } catch (error) {
      toast.error(getAuthErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  const registerHref = redirect === "/" ? "/register" : `/register?redirect=${encodeURIComponent(redirect)}`;

  return (
    <section className="section-pad">
      <div className="container-shell max-w-md">
        <div className="card p-7">
          <h1 className="text-3xl font-black">Login</h1>
          <form onSubmit={handleEmailLogin} className="mt-6 space-y-4">
            <div>
              <label className="label">Email</label>
              <input className="input" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
            </div>
            <div>
              <label className="label">Password</label>
              <input className="input" type="password" required value={password} onChange={(event) => setPassword(event.target.value)} />
            </div>
            <button type="button" className="text-sm font-bold text-violet-600">Forget Password?</button>
            <button className="btn btn-primary w-full" disabled={busy}>{busy ? "Logging in..." : "Login"}</button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-muted">
            <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />OR<span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
          </div>

          <button type="button" onClick={handleGoogleLogin} className="btn btn-secondary w-full" disabled={busy}>Continue with Google</button>
          <p className="mt-5 text-center text-sm text-muted">New here? <Link className="font-bold text-violet-600" href={registerHref}>Register</Link></p>
        </div>
      </div>
    </section>
  );
}
