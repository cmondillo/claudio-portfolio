import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projekte",
  description: "Portfolio-Projekte von Claudio Mondillo – Enterprise Integration, Azure, AI und Blockchain.",
};

const domainColors: Record<string, string> = {
  "Enterprise Integration": "text-blue-400 bg-blue-500/10 border-blue-500/20",
  "Cloud Architecture":     "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  "DevOps":                 "text-violet-400 bg-violet-500/10 border-violet-500/20",
  "AI & Automation":        "text-purple-400 bg-purple-500/10 border-purple-500/20",
  "Blockchain":             "text-pink-400 bg-pink-500/10 border-pink-500/20",
};

export default function ProjectsPage() {
  const sorted = [...projects].sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-site mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="text-blue-400 text-sm font-mono uppercase tracking-widest mb-4">
            Portfolio
          </p>
          <h1 className="text-5xl font-bold text-zinc-100 tracking-tight mb-4">
            Projekte
          </h1>
          <p className="text-zinc-400 max-w-xl text-lg">
            Reale Enterprise-Projekte, KI-Lösungen und Blockchain-Implementierungen –
            jedes mit einem konkreten Problem, einer durchdachten Architektur und messbarem Ergebnis.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {sorted.map((project) => {
            const colorClass = domainColors[project.domain] ?? "text-zinc-400 bg-zinc-500/10 border-zinc-500/20";
            return (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="group block">
                <div className="h-full bg-surface border border-border hover:border-border-hover rounded-xl p-8 transition-all duration-300 hover:shadow-glow-sm">
                  <span className={`inline-block text-xs font-mono border rounded-md px-2 py-0.5 mb-5 ${colorClass}`}>
                    {project.domain}
                  </span>
                  <h2 className="text-xl font-bold text-zinc-100 mb-3 group-hover:text-white transition-colors">
                    {project.title.de}
                  </h2>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                    {project.subtitle.de}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs font-mono bg-zinc-800 text-zinc-400 rounded-md px-1.5 py-0.5">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-zinc-500 group-hover:text-blue-400 transition-colors text-sm font-medium">
                    Projekt ansehen
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
