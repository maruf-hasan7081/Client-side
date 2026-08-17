"use client";

import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import PrivateRoute from "@/components/PrivateRoute";
import LoadingSpinner from "@/components/LoadingSpinner";
import Modal from "@/components/Modal";
import IdeaForm from "@/components/IdeaForm";
import { useAuth } from "@/context/AuthContext";
import { apiFetch } from "@/lib/api";

export default function MyIdeasPage() {
  const { user } = useAuth();
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);

  async function loadIdeas() {
    if (!user) return;
    setLoading(true);
    try {
      const data = await apiFetch(`/ideas/user/${encodeURIComponent(user.email)}`);
      setIdeas(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadIdeas();
  }, [user]);

  function startEdit(idea) {
    setEditing({ ...idea, tags: (idea.tags || []).join(", ") });
  }

  async function updateIdea(event) {
    event.preventDefault();
    setBusy(true);
    try {
      const payload = {
        ...editing,
        tags: editing.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      };
      delete payload._id;
      delete payload.creatorEmail;
      delete payload.creatorName;
      delete payload.creatorPhoto;
      delete payload.createdAt;
      delete payload.updatedAt;

      await apiFetch(`/ideas/${editing._id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
      toast.success("Idea updated");
      setEditing(null);
      await loadIdeas();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteIdea() {
    if (!deleting) return;
    setBusy(true);
    try {
      await apiFetch(`/ideas/${deleting._id}`, { method: "DELETE" });
      toast.success("Idea deleted");
      setDeleting(null);
      await loadIdeas();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <PrivateRoute>
      <section className="section-pad">
        <div className="container-shell">
          <div className="mb-7">
            <span className="badge">My Ideas</span>
            <h1 className="mt-3 text-4xl font-black">Manage My Ideas</h1>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid gap-4">
              {ideas.map((idea) => (
                <div key={idea._id} className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                  <img src={idea.imageURL} alt={idea.title} className="h-24 w-full rounded-xl object-cover sm:w-32" />
                  <div className="flex-1">
                    <span className="badge">{idea.category}</span>
                    <h2 className="mt-2 text-xl font-black">{idea.title}</h2>
                    <p className="line-clamp-2 mt-1 text-sm text-muted">{idea.shortDescription}</p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => startEdit(idea)} className="btn btn-secondary"><Pencil size={16} />Update</button>
                    <button type="button" onClick={() => setDeleting(idea)} className="btn btn-danger"><Trash2 size={16} />Delete</button>
                  </div>
                </div>
              ))}
              {!ideas.length && <div className="card p-8 text-center">You have not added any ideas yet.</div>}
            </div>
          )}
        </div>

        <Modal open={Boolean(editing)} title="Update Idea" onClose={() => setEditing(null)}>
          {editing && <IdeaForm value={editing} onChange={setEditing} onSubmit={updateIdea} submitLabel="Save Changes" busy={busy} />}
        </Modal>

        <Modal open={Boolean(deleting)} title="Confirm Delete" onClose={() => setDeleting(null)} width="max-w-md">
          <p className="text-muted">Are you sure you want to delete <b>{deleting?.title}</b>?</p>
          <div className="mt-5 flex gap-2">
            <button type="button" className="btn btn-danger" onClick={deleteIdea} disabled={busy}>{busy ? "Deleting..." : "Delete"}</button>
            <button type="button" className="btn btn-secondary" onClick={() => setDeleting(null)} disabled={busy}>Cancel</button>
          </div>
        </Modal>
      </section>
    </PrivateRoute>
  );
}
