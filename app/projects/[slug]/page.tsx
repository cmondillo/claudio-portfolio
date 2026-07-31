import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/SocialIcons";
import { ArchDiagram } from "@/components/diagrams/ArchDiagram";
import { diagrams } from "@/components/diagrams/diagrams";
import { projects, getProjectBySlug } from "@/lib/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Projekt nicht gefunden" };
  return {
    title: project.title.de,
    description: project.subtitle.de,
  };
}

const domainColors: Record<string, string> = {
  "Enterprise Integration": "text-blue-400 bg-blue-500/10 border-blue-500/20",
  "Cloud Architecture":     "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  "DevOps":                 "text-violet-400 bg-violet-500/10 border-violet-500/20",
  "AI & Automation":        "text-purple-400 bg-purple-500/10 border-purple-500/20",
  "Blockchain":             "text-pink-400 bg-pink-500/10 border-pink-500/20",
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const colorClass = domainColors[project.domain] ?? "text-zinc-400 bg-zinc-500/10 border-zinc-500/20";
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prev = projects[currentIndex - 1];
  const next = projects[currentIndex + 1];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Back */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm mb-10 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Alle Projekte
        </Link>

        {/* Header */}
        <span className={`inline-block text-xs font-mono border rounded-md px-2.5 py-1 mb-6 ${colorClass}`}>
          {project.domain}
        </span>

        <h1 className="text-4xl md:text-5xl font-bold text-zinc-100 tracking-tight mb-4 leading-tight">
          {project.title.de}
        </h1>
        <p className="text-zinc-400 text-xl leading-relaxed mb-8">
          {project.subtitle.de}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-12 pb-12 border-b border-border">
          {project.tags.map((tag) => (
            <span key={tag} className="text-sm font-mono bg-zinc-800 border border-zinc-700 text-zinc-300 rounded-md px-2.5 py-1">
              {tag}
            </span>
          ))}
        </div>

        {/* Sections */}
        <div className="space-y-12">
          <Section title="Ausgangslage" subtitle="Das Problem">
            <p className="text-zinc-300 leading-relaxed text-lg">{project.problem.de}</p>
          </Section>

          <Section title="Herausforderung" subtitle="Warum es schwierig war">
            <p className="text-zinc-300 leading-relaxed text-lg">{project.challenge.de}</p>
          </Section>

          <Section title="Architektur & Lösung" subtitle="Der Ansatz">
            <p className="text-zinc-300 leading-relaxed text-lg">{project.solution.de}</p>
            {diagrams[project.slug] && (
              <div className="mt-6">
                <ArchDiagram
                  title={diagrams[project.slug].title}
                  rows={diagrams[project.slug].rows}
                />
              </div>
            )}
          </Section>

          <Section title="Ergebnis" subtitle="Der Mehrwert">
            <p className="text-zinc-300 leading-relaxed text-lg">{project.result.de}</p>
          </Section>
        </div>

        {/* GitHub link */}
        {project.githubUrl && (
          <div className="mt-12 pt-12 border-t border-border">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 border border-border hover:border-border-hover rounded-xl text-zinc-300 hover:text-zinc-100 transition-all duration-200 group"
            >
              <GitHubIcon size={18} />
              <span className="font-medium">Demo-Repository auf GitHub</span>
              <ExternalLink size={14} className="text-zinc-500 group-hover:text-zinc-300 transition-colors" />
            </a>
          </div>
        )}

        {/* Prev / Next navigation */}
        {(prev || next) && (
          <div className="mt-16 pt-8 border-t border-border flex justify-between gap-4">
            {prev ? (
              <Link href={`/projects/${prev.slug}`} className="group flex-1 text-left">
                <p className="text-zinc-600 text-xs mb-1">← Vorheriges</p>
                <p className="text-zinc-400 group-hover:text-zinc-100 transition-colors text-sm font-medium">
                  {prev.title.de}
                </p>
              </Link>
            ) : <div className="flex-1" />}
            {next && (
              <Link href={`/projects/${next.slug}`} className="group flex-1 text-right">
                <p className="text-zinc-600 text-xs mb-1">Nächstes →</p>
                <p className="text-zinc-400 group-hover:text-zinc-100 transition-colors text-sm font-medium">
                  {next.title.de}
                </p>
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-zinc-600 text-xs font-mono uppercase tracking-widest mb-1">{subtitle}</p>
      <h2 className="text-xl font-bold text-zinc-100 mb-4">{title}</h2>
      {children}
    </div>
  );
}
