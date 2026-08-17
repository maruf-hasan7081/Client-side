"use client";

import Link from "next/link";
import { ArrowRight, BrainCircuit, Rocket, Users } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    eyebrow: "Share startup ideas",
    title: "Turn an early idea into a clearer startup concept.",
    text: "Publish your startup idea and explain the problem, target audience, and proposed solution.",
    Icon: Rocket,
  },
  {
    eyebrow: "Explore innovation",
    title: "Discover ideas created by the community.",
    text: "Browse startup concepts from different categories and open the full idea details.",
    Icon: BrainCircuit,
  },
  {
    eyebrow: "Discuss and refine",
    title: "Use community comments to improve an idea.",
    text: "Join discussions, provide feedback, and help idea creators refine their concepts.",
    Icon: Users,
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((value) => (value + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[index];

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,.5),transparent_38%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,.25),transparent_35%)]" />
      <div className="container-shell relative grid min-h-[520px] items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <span className="mb-4 inline-flex rounded-full border border-violet-300/30 bg-violet-400/10 px-3 py-1 text-sm font-bold text-violet-200">
            {slide.eyebrow}
          </span>
          <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">{slide.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300">{slide.text}</p>
          <Link href="/ideas" className="btn btn-primary mt-7">
            Explore Ideas <ArrowRight size={18} />
          </Link>
          <div className="mt-8 flex gap-2">
            {slides.map((_, slideIndex) => (
              <button
                type="button"
                key={slideIndex}
                aria-label={`Go to slide ${slideIndex + 1}`}
                onClick={() => setIndex(slideIndex)}
                className={`h-2 rounded-full transition-all ${index === slideIndex ? "w-10 bg-white" : "w-4 bg-white/35"}`}
              />
            ))}
          </div>
        </div>
        <div className="hidden place-items-center md:grid">
          <div className="grid h-72 w-72 place-items-center rounded-[3rem] border border-white/15 bg-white/10 shadow-2xl backdrop-blur">
            <slide.Icon size={112} strokeWidth={1.3} />
          </div>
        </div>
      </div>
    </section>
  );
}
