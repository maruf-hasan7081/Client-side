import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function IdeaCard({ idea }) {
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <div className="h-44 overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img src={idea.imageURL} alt={idea.title} className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="badge self-start">{idea.category}</span>
        <h3 className="mt-3 text-xl font-black">{idea.title}</h3>
        <p className="line-clamp-3 mt-2 text-sm leading-6 text-muted">{idea.shortDescription}</p>
        <p className="mt-3 text-sm"><span className="font-bold">Target Audience:</span> <span className="text-muted">{idea.targetAudience}</span></p>
        <div className="mt-auto pt-5">
          <Link className="btn btn-primary px-3 py-2 text-sm" href={`/ideas/${idea._id}`}>
            View Details <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
