"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { toast } from "sonner";
import IdeaCard from "@/components/IdeaCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import { apiFetch } from "@/lib/api";

const categories = ["All", "Tech", "Health", "AI", "Education", "Finance", "Environment", "E-commerce", "Social Impact", "Other"];

export default function IdeasPage() {
  return (
    <Suspense fallback={<LoadingSpinner label="Loading ideas..." />}>
      <IdeasContent />
    </Suspense>
  );
}

function IdeasContent() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const query = new URLSearchParams();
        if (search.trim()) query.set("search", search.trim());
        if (category !== "All") query.set("category", category);
        const suffix = query.toString() ? `?${query.toString()}` : "";
        const data = await apiFetch(`/ideas${suffix}`);
        setIdeas(data);
      } catch (error) {
        setIdeas([]);
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search, category]);

  return (
    <section className="section-pad">
      <div className="container-shell">
        <div className="mb-7">
          <span className="badge">Ideas</span>
          <h1 className="mt-3 text-4xl font-black">Startup Ideas</h1>
        </div>

        <div className="card mb-7 grid gap-3 p-4 md:grid-cols-3">
          <label className="relative md:col-span-2">
            <Search className="absolute left-3 top-3.5 text-slate-400" size={18} />
            <input
              className="input pl-10"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by idea title..."
            />
          </label>
          <select className="input" value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : ideas.length ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ideas.map((idea) => <IdeaCard key={idea._id} idea={idea} />)}
          </div>
        ) : (
          <div className="card p-10 text-center">
            <h2 className="text-xl font-black">No matching ideas</h2>
          </div>
        )}
      </div>
    </section>
  );
}
