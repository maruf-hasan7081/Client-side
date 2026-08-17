"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import PrivateRoute from "@/components/PrivateRoute";
import LoadingSpinner from "@/components/LoadingSpinner";
import Modal from "@/components/Modal";
import { useAuth } from "@/context/AuthContext";
import { apiFetch, formatDate } from "@/lib/api";

export default function IdeaDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [idea, setIdea] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [editingComment, setEditingComment] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadDetails() {
    if (!user) return;
    setLoading(true);
    try {
      const [ideaData, commentData] = await Promise.all([
        apiFetch(`/ideas/${id}`),
        apiFetch(`/comments/idea/${id}`),
      ]);
      setIdea(ideaData);
      setComments(commentData);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDetails();
  }, [id, user]);

  async function addComment(event) {
    event.preventDefault();
    const text = commentText.trim();
    if (!text) return;

    try {
      await apiFetch("/comments", {
        method: "POST",
        body: JSON.stringify({ ideaId: id, text }),
      });
      setCommentText("");
      toast.success("Comment added");
      await loadDetails();
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function saveCommentEdit() {
    const text = editingComment?.text?.trim();
    if (!text) return toast.error("Comment cannot be empty");

    try {
      await apiFetch(`/comments/${editingComment._id}`, {
        method: "PATCH",
        body: JSON.stringify({ text }),
      });
      toast.success("Comment updated");
      setEditingComment(null);
      await loadDetails();
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function deleteComment(comment) {
    try {
      await apiFetch(`/comments/${comment._id}`, { method: "DELETE" });
      toast.success("Comment deleted");
      await loadDetails();
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <PrivateRoute>
      {loading ? (
        <LoadingSpinner />
      ) : idea ? (
        <section className="section-pad">
          <div className="container-shell">
            <article className="card overflow-hidden">
              <img src={idea.imageURL} alt={idea.title} className="h-72 w-full object-cover" />
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge">{idea.category}</span>
                  {idea.tags?.map((tag) => (
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-xs dark:bg-slate-800" key={tag}>#{tag}</span>
                  ))}
                </div>
                <h1 className="mt-4 text-3xl font-black sm:text-4xl">{idea.title}</h1>
                <p className="mt-3 text-lg text-muted">{idea.shortDescription}</p>

                <div className="mt-7 grid gap-5 md:grid-cols-2">
                  <Detail label="Detailed Description" value={idea.detailedDescription} full />
                  <Detail label="Target Audience" value={idea.targetAudience} />
                  <Detail label="Estimated Budget" value={idea.estimatedBudget || "Not specified"} />
                  <Detail label="Problem Statement" value={idea.problemStatement} full />
                  <Detail label="Proposed Solution" value={idea.proposedSolution} full />
                  <Detail label="Created By" value={idea.creatorName} />
                </div>
              </div>
            </article>

            <section className="card mt-7 p-6">
              <h2 className="text-2xl font-black">Comments</h2>
              <form onSubmit={addComment} className="mt-4 flex flex-col gap-2 sm:flex-row">
                <input
                  className="input"
                  value={commentText}
                  onChange={(event) => setCommentText(event.target.value)}
                  placeholder="Write a comment..."
                  required
                />
                <button className="btn btn-primary">Add Comment</button>
              </form>

              <div className="mt-6 space-y-3">
                {comments.length ? comments.map((comment) => (
                  <div key={comment._id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <b>{comment.userName}</b>
                        <p className="text-xs text-muted">{formatDate(comment.createdAt)}</p>
                      </div>
                      {comment.userEmail === user?.email && (
                        <div className="flex gap-1">
                          <button type="button" className="btn btn-secondary p-2" onClick={() => setEditingComment({ ...comment })} aria-label="Edit comment">
                            <Pencil size={15} />
                          </button>
                          <button type="button" className="btn btn-secondary p-2 text-red-600" onClick={() => deleteComment(comment)} aria-label="Delete comment">
                            <Trash2 size={15} />
                          </button>
                        </div>
                      )}
                    </div>
                    <p className="prose-wrap mt-3 text-sm">{comment.text}</p>
                  </div>
                )) : (
                  <p className="text-sm text-muted">No comments yet.</p>
                )}
              </div>
            </section>
          </div>

          <Modal open={Boolean(editingComment)} title="Edit Comment" onClose={() => setEditingComment(null)} width="max-w-lg">
            {editingComment && (
              <>
                <textarea
                  className="input min-h-28"
                  value={editingComment.text}
                  onChange={(event) => setEditingComment({ ...editingComment, text: event.target.value })}
                />
                <button type="button" className="btn btn-primary mt-3" onClick={saveCommentEdit}>Save Changes</button>
              </>
            )}
          </Modal>
        </section>
      ) : (
        <div className="section-pad text-center">Idea not found.</div>
      )}
    </PrivateRoute>
  );
}

function Detail({ label, value, full = false }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <h3 className="font-black">{label}</h3>
      <p className="prose-wrap mt-2 leading-7 text-muted">{value}</p>
    </div>
  );
}
