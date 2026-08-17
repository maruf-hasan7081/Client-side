import Link from "next/link";
import { Github, Lightbulb, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="container-shell grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="mb-3 flex items-center gap-2 text-xl font-black">
            <Lightbulb size={22} className="text-violet-600" />
            IdeaVault
          </div>
          <p className="max-w-md text-sm text-muted">Share startup ideas, explore community concepts, and discuss ideas through comments.</p>
        </div>
        <div>
          <h3 className="mb-3 font-black">Platform</h3>
          <div className="flex flex-col gap-2 text-sm text-muted">
            <Link href="/ideas">Ideas</Link>
            <Link href="/ideas?category=AI">AI Category</Link>
            <Link href="/ideas?category=Education">Education Category</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-3 font-black">Contact</h3>
          <p className="text-sm text-muted">hello@ideavault.example</p>
          <div className="mt-3 flex items-center gap-3">
            <a aria-label="GitHub" href="https://github.com" target="_blank" rel="noreferrer"><Github size={19} /></a>
            <a aria-label="LinkedIn" href="https://linkedin.com" target="_blank" rel="noreferrer"><Linkedin size={19} /></a>
            <a aria-label="X" href="https://x.com" target="_blank" rel="noreferrer" className="font-black">𝕏</a>
          </div>
        </div>
      </div>
      <div className="container-shell mt-8 border-t border-slate-200 pt-5 text-center text-xs text-muted dark:border-slate-800">
        © {new Date().getFullYear()} IdeaVault. All rights reserved.
      </div>
    </footer>
  );
}
