"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { toast } from "sonner";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { auth, firebaseConfigured } from "@/lib/firebase";

function validPassword(password) {
  return password.length >= 6 && /[A-Z]/.test(password) && /[a-z]/.test(password);
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<LoadingSpinner label="Opening registration..." />}>
      <RegisterForm />
    </Suspense>
  );
}

function RegisterForm() {
  const [form, setForm] = useState({ name: "", email: "", photoURL: "", password: "" });
  const [busy, setBusy] = useState(false);
  const { exchangeJwt } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  function setField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleRegister(event) {
    event.preventDefault();
    if (!validPassword(form.password)) {
      return toast.error("Password must be at least 6 characters and include uppercase and lowercase letters.");
    }
    if (!firebaseConfigured) return toast.error("Firebase configuration is missing.");

    setBusy(true);
    try {
      const result = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await updateProfile(result.user, { displayName: form.name, photoURL: form.photoURL });
      await exchangeJwt(result.user);
      await apiFetch("/users", {
        method: "POST",
        body: JSON.stringify({ email: result.user.email, name: form.name, photoURL: form.photoURL }),
      });
      router.replace(redirect);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="section-pad">
      <div className="container-shell max-w-md">
        <div className="card p-7">
          <h1 className="text-3xl font-black">Register</h1>
          <form onSubmit={handleRegister} className="mt-6 space-y-4">
            <div>
              <label className="label">Name</label>
              <input className="input" required value={form.name} onChange={(event) => setField("name", event.target.value)} />
            </div>
            <div>
              <label className="label">Email</label>
              <input className="input" type="email" required value={form.email} onChange={(event) => setField("email", event.target.value)} />
            </div>
            <div>
              <label className="label">Photo URL</label>
              <input className="input" type="url" required value={form.photoURL} onChange={(event) => setField("photoURL", event.target.value)} />
            </div>
            <div>
              <label className="label">Password</label>
              <input className="input" type="password" required value={form.password} onChange={(event) => setField("password", event.target.value)} />
              <p className="mt-1 text-xs text-muted">Minimum 6 characters with uppercase and lowercase letters.</p>
            </div>
            <button className="btn btn-primary w-full" disabled={busy}>{busy ? "Creating..." : "Register"}</button>
          </form>
          <p className="mt-5 text-center text-sm text-muted">Already registered? <Link className="font-bold text-violet-600" href="/login">Login</Link></p>
        </div>
      </div>
    </section>
  );
}
