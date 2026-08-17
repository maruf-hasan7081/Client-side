"use client";

import { useEffect, useState } from "react";
import { updateProfile } from "firebase/auth";
import { toast } from "sonner";
import PrivateRoute from "@/components/PrivateRoute";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";

export default function ProfilePage() {
  const { user, refreshProfile } = useAuth();
  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.displayName || "");
      setPhotoURL(user.photoURL || "");
    }
  }, [user]);

  async function updateUserProfile(event) {
    event.preventDefault();
    setBusy(true);
    try {
      await updateProfile(user, { displayName: name, photoURL });
      await apiFetch(`/users/${encodeURIComponent(user.email)}`, {
        method: "PATCH",
        body: JSON.stringify({ name, photoURL }),
      });
      refreshProfile();
      toast.success("Profile updated");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <PrivateRoute>
      <section className="section-pad">
        <div className="container-shell max-w-xl">
          <div className="card p-7">
            <h1 className="text-3xl font-black">Profile Management</h1>
            <form onSubmit={updateUserProfile} className="mt-6 space-y-4">
              <div>
                <label className="label">Email</label>
                <input className="input" value={user?.email || ""} disabled />
              </div>
              <div>
                <label className="label">Name</label>
                <input className="input" required value={name} onChange={(event) => setName(event.target.value)} />
              </div>
              <div>
                <label className="label">Photo URL</label>
                <input className="input" type="url" required value={photoURL} onChange={(event) => setPhotoURL(event.target.value)} />
              </div>
              <button className="btn btn-primary" disabled={busy}>{busy ? "Saving..." : "Update Profile"}</button>
            </form>
          </div>
        </div>
      </section>
    </PrivateRoute>
  );
}
