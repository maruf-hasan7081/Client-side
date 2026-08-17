"use client";

import Link from "next/link";
import { BrainCircuit, GraduationCap, HeartPulse, Leaf, Lightbulb, MessageSquareText, SearchCheck } from "lucide-react";
import { useEffect, useState } from "react";
import HeroSlider from "@/components/HeroSlider";
import IdeaCard from "@/components/IdeaCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import { apiFetch } from "@/lib/api";

const categories = [
  { name: "AI", Icon: BrainCircuit },
  { name: "Health", Icon: HeartPulse },
  { name: "Education", Icon: GraduationCap },
  { name: "Environment", Icon: Leaf },
];

export default function Home() {
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch("/ideas/trending")
      .then(setIdeas)
      .catch(() => setIdeas([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <HeroSlider />

      <section className="section-pad">
        <div className="container-shell">
          <div className="mb-8">
            <span className="badge">Trending Ideas</span>
            <h2 className="mt-3 text-3xl font-black">Explore Trending Startup Ideas</h2>
          </div>
          {loading ? (
            <LoadingSpinner />
          ) : ideas.length ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {ideas.map((idea) => <IdeaCard key={idea._id} idea={idea} />)}
            </div>
          ) : (
            <div className="card p-8 text-center">
              <Lightbulb className="mx-auto mb-3 text-violet-600" />
              <h3 className="font-black">No ideas available yet</h3>
            </div>
          )}
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-slate-950">
        <div className="container-shell">
          <div className="mb-8 text-center">
            <span className="badge">Categories</span>
            <h2 className="mt-3 text-3xl font-black">Popular Categories</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map(({ name, Icon }) => (
              <Link key={name} href={`/ideas?category=${encodeURIComponent(name)}`} className="card p-6 text-center transition hover:-translate-y-1 hover:border-violet-300">
                <Icon className="mx-auto mb-3 text-violet-600" size={32} />
                <h3 className="font-black">{name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="mb-8 text-center">
            <span className="badge">How It Works</span>
            <h2 className="mt-3 text-3xl font-black">Share, Explore, and Discuss</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              [Lightbulb, "1. Share", "Publish your startup idea with the required details."],
              [SearchCheck, "2. Explore", "Discover startup ideas shared by other users."],
              [MessageSquareText, "3. Discuss", "Add comments and provide feedback on ideas."],
            ].map(([Icon, title, text]) => (
              <div className="card p-7" key={title}>
                <Icon className="mb-4 text-violet-600" />
                <h3 className="text-xl font-black">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
