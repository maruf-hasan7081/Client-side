"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { toast } from "sonner";
import PrivateRoute from "@/components/PrivateRoute";
import LoadingSpinner from "@/components/LoadingSpinner";
import { useAuth } from "@/context/AuthContext";
import { apiFetch, formatDate } from "@/lib/api";

export default function MyInteractionsPage() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    apiFetch(`/interactions/${encodeURIComponent(user.email)}`)
      .then(setItems)
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }, [user]);

  return (
    <PrivateRoute>
      <section className="section-pad">
        <div className="container-shell">
          <div className="mb-7">
            <span className="badge">My Interactions</span>
            <h1 className="mt-3 text-4xl font-black">Commented Ideas</h1>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid gap-4">
              {items.map((item) => (
                <div key={item.idea._id} className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                  <MessageCircle className="shrink-0 text-violet-600" />
                  <div className="flex-1">
                    <span className="badge">{item.idea.category}</span>
                    <h2 className="mt-2 text-xl font-black">{item.idea.title}</h2>
                    <p className="mt-1 text-sm text-muted">Last commented: {formatDate(item.lastCommentAt)}</p>
                  </div>
                  <Link href={`/ideas/${item.idea._id}`} className="btn btn-primary">View Details</Link>
                </div>
              ))}
              {!items.length && <div className="card p-8 text-center">You have not commented on any ideas yet.</div>}
            </div>
          )}
        </div>
      </section>
    </PrivateRoute>
  );
}
