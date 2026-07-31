import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Artikel über Enterprise Integration, Azure, AI und Blockchain von Claudio Mondillo.",
};

// Static placeholder posts for slugs without MDX files yet
const staticPosts = [
  { slug: "event-driven-architecture", title: "Event-Driven Architecture in der Praxis", excerpt: "Warum Events die bessere API sind – und wann du besser bei REST bleibst.", date: "2026-03-01", readingTime: 10, tags: ["Architecture", "Events", "Azure Service Bus"] },
  { slug: "ai-agents-enterprise", title: "AI Agents im Enterprise-Umfeld", excerpt: "Wie autonome KI-Agenten reale Unternehmensprozesse automatisieren – sicher, auditierbar, GDPR-konform.", date: "2026-04-12", readingTime: 9, tags: ["AI", "Agents", "Automation"] },
  { slug: "smart-contracts-security", title: "Smart Contract Security: Was Entwickler wissen müssen", excerpt: "Reentrancy, Access Control, Oracle Manipulation – die häufigsten Sicherheitslücken.", date: "2026-05-05", readingTime: 11, tags: ["Solidity", "Security", "Blockchain"] },
  { slug: "sap-integration-patterns", title: "SAP-Integration: Muster und Anti-Muster", excerpt: "Welche Integrationsarchitekturen mit SAP funktionieren – und welche auf lange Sicht Probleme schaffen.", date: "2026-06-20", readingTime: 10, tags: ["SAP", "Integration", "BizTalk"] },
];

export default function BlogPage() {
  const mdxPosts = getAllPosts();

  // Merge: real MDX posts first, then static placeholders for missing slugs
  const mdxSlugs = new Set(mdxPosts.map((p) => p.slug));
  const allPosts = [
    ...mdxPosts.map((p) => ({ ...p, hasContent: true })),
    ...staticPosts.filter((p) => !mdxSlugs.has(p.slug)).map((p) => ({ ...p, hasContent: false })),
  ].sort((a, b) => (a.date > b.date ? -1 : 1));

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-site mx-auto">
        <div className="mb-16">
          <p className="text-blue-400 text-sm font-mono uppercase tracking-widest mb-4">Blog</p>
          <h1 className="text-5xl font-bold text-zinc-100 tracking-tight mb-4">Artikel & Insights</h1>
          <p className="text-zinc-400 max-w-xl text-lg">
            Technische Einblicke aus der Praxis – Enterprise Integration, Cloud-Architektur, KI und Blockchain.
          </p>
        </div>

        <div className="space-y-4">
          {allPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 p-6 rounded-xl border border-border hover:border-border-hover bg-surface hover:bg-zinc-800/30 transition-all duration-200">
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-xs font-mono bg-zinc-800 text-zinc-500 rounded-md px-1.5 py-0.5">{tag}</span>
                    ))}
                    {!post.hasContent && (
                      <span className="text-xs font-mono bg-zinc-800/50 text-zinc-600 rounded-md px-1.5 py-0.5 border border-zinc-700/50">Demnächst</span>
                    )}
                  </div>
                  <h2 className="text-zinc-100 font-semibold group-hover:text-white transition-colors mb-1.5 leading-snug">{post.title}</h2>
                  <p className="text-zinc-500 text-sm leading-relaxed">{post.excerpt}</p>
                </div>
                <div className="flex md:flex-col items-center md:items-end gap-4 md:gap-2 shrink-0">
                  <div className="flex items-center gap-1.5 text-zinc-600 text-xs">
                    <Clock size={12} />
                    {post.readingTime} min
                  </div>
                  <p className="text-zinc-600 text-xs">
                    {new Date(post.date).toLocaleDateString("de-CH", { day: "2-digit", month: "short", year: "numeric" })}
                  </p>
                  <ArrowRight size={14} className="text-zinc-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
