"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/projects";

const domainColors: Record<string, string> = {
  "Enterprise Integration": "text-blue-400 bg-blue-500/10 border-blue-500/20",
  "Cloud Architecture":     "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  "DevOps":                 "text-violet-400 bg-violet-500/10 border-violet-500/20",
  "AI & Automation":        "text-purple-400 bg-purple-500/10 border-purple-500/20",
  "Blockchain":             "text-pink-400 bg-pink-500/10 border-pink-500/20",
};

export function ProjectsSection() {
  const sorted = [...projects].sort((a, b) => a.order - b.order);

  return (
    <section className="py-32 px-6 bg-surface/40">
      <div className="max-w-site mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-blue-400 text-sm font-mono uppercase tracking-widest mb-4">
              Projekte
            </p>
            <h2 className="text-4xl font-bold text-zinc-100 tracking-tight leading-tight">
              Was ich gebaut habe.
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100 transition-colors group shrink-0"
          >
            Alle Projekte
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sorted.map((project, i) => {
            const colorClass = domainColors[project.domain] ?? "text-zinc-400 bg-zinc-500/10 border-zinc-500/20";
            return (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
              >
                <Link href={`/projects/${project.slug}`} className="block group h-full">
                  <motion.div
                    whileHover={{ y: -3 }}
                    className="h-full bg-surface border border-border hover:border-border-hover rounded-xl p-6 transition-all duration-300 hover:shadow-glow-sm flex flex-col"
                  >
                    {/* Domain badge */}
                    <span className={`inline-block text-xs font-mono border rounded-md px-2 py-0.5 mb-4 ${colorClass}`}>
                      {project.domain}
                    </span>

                    {/* Title */}
                    <h3 className="text-zinc-100 font-semibold mb-2 group-hover:text-white transition-colors leading-snug">
                      {project.title.de}
                    </h3>

                    {/* Subtitle */}
                    <p className="text-zinc-500 text-sm leading-relaxed flex-1 mb-5">
                      {project.subtitle.de}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono bg-zinc-800 text-zinc-400 rounded-md px-1.5 py-0.5"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="text-xs font-mono text-zinc-600">
                          +{project.tags.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Arrow */}
                    <div className="flex items-center gap-1.5 text-zinc-500 group-hover:text-blue-400 transition-colors text-sm">
                      <span>Details</span>
                      <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


