"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import PrivateRoute from "@/components/PrivateRoute";
import IdeaForm, { emptyIdea } from "@/components/IdeaForm";
import { apiFetch } from "@/lib/api";

export default function AddIdeaPage() {
  const [form, setForm] = useState(emptyIdea);
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submitIdea(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const payload = {
        ...form,
        tags: form.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      };
      const data = await apiFetch("/ideas", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      toast.success("Idea added successfully");
      router.push(`/ideas/${data.insertedId}`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <PrivateRoute>
      <section className="section-pad">
        <div className="container-shell max-w-4xl">
          <div className="mb-7">
            <span className="badge">Add Idea</span>
            <h1 className="mt-3 text-4xl font-black">Submit a Startup Idea</h1>
          </div>
          <div className="card p-6">
            <IdeaForm value={form} onChange={setForm} onSubmit={submitIdea} busy={busy} submitLabel="Add Idea" />
          </div>
        </div>
      </section>
    </PrivateRoute>
  );
}
