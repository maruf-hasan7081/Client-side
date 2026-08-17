"use client";

import { useEffect, useState } from "react";
import { updateProfile } from "firebase/auth";
import { toast } from "sonner";
import PrivateRoute from "@/components/PrivateRoute";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";
import { profileImageToDataUrl } from "@/lib/imageFile";

export default function ProfilePage() {
  const { user, profile, refreshProfile } = useAuth();
  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) {
      setName(profile?.name || user.displayName || "");
      setPhotoURL(profile?.photoURL || "");
    }
  }, [profile, user]);

  async function updateUserProfile(event) {
    event.preventDefault();
    setBusy(true);
    try {
      await updateProfile(user, { displayName: name });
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

  async function handlePhotoChange(event) {
    try {
      setPhotoURL(await profileImageToDataUrl(event.target.files?.[0]));
    } catch (error) {
      event.target.value = "";
      toast.error(error.message);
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
                <label className="label">Profile Image</label>
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 overflow-hidden rounded-xl border border-slate-300 bg-slate-100 dark:border-slate-700 dark:bg-slate-900">
                    {photoURL ? (
                      <img src={photoURL} alt="Profile preview" className="h-full w-full object-cover" />
                    ) : (
                      <div className="grid h-full w-full place-items-center text-xl font-black text-muted">
                        {name.trim().charAt(0).toUpperCase() || "I"}
                      </div>
                    )}
                  </div>
                  <input className="input" type="file" accept="image/*" onChange={handlePhotoChange} />
                </div>
              </div>
              <button className="btn btn-primary" disabled={busy}>{busy ? "Saving..." : "Update Profile"}</button>
            </form>
          </div>
        </div>
      </section>
    </PrivateRoute>
  );
}
