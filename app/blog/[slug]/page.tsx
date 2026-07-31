import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Artikel nicht gefunden" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-6">
        <div className="max-w-2xl mx-auto">
          <Link href="/blog" className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm mb-10 group">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Alle Artikel
          </Link>
          <div className="rounded-xl border border-border bg-surface p-12 text-center">
            <h1 className="text-xl font-bold text-zinc-100 mb-3">Artikel in Vorbereitung</h1>
            <p className="text-zinc-500">Dieser Artikel erscheint demnächst.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-2xl mx-auto">
        <Link href="/blog" className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm mb-10 group">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Alle Artikel
        </Link>

        {/* Header */}
        <div className="flex flex-wrap gap-2 mb-6">
          {post.tags.map((tag) => (
            <span key={tag} className="text-xs font-mono bg-zinc-800 text-zinc-400 border border-zinc-700 rounded-md px-2 py-0.5">{tag}</span>
          ))}
        </div>
        <h1 className="text-4xl font-bold text-zinc-100 tracking-tight mb-4 leading-tight">{post.title}</h1>
        <p className="text-zinc-400 text-lg mb-8">{post.excerpt}</p>

        <div className="flex items-center gap-6 text-zinc-600 text-sm mb-12 pb-8 border-b border-border">
          <span className="flex items-center gap-1.5">
            <Calendar size={13} />
            {new Date(post.date).toLocaleDateString("de-CH", { day: "2-digit", month: "long", year: "numeric" })}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={13} />
            {post.readingTime} min Lesezeit
          </span>
        </div>

        {/* Content */}
        <div className="prose prose-invert prose-zinc max-w-none
          prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-zinc-100
          prose-h1:text-3xl prose-h2:text-2xl prose-h2:mt-10 prose-h3:text-lg
          prose-p:text-zinc-300 prose-p:leading-relaxed
          prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline
          prose-strong:text-zinc-100 prose-strong:font-semibold
          prose-code:text-blue-300 prose-code:bg-zinc-800 prose-code:rounded prose-code:px-1.5 prose-code:py-0.5 prose-code:text-sm prose-code:font-mono prose-code:before:content-none prose-code:after:content-none
          prose-pre:bg-zinc-900 prose-pre:border prose-pre:border-zinc-800 prose-pre:rounded-xl
          prose-table:text-zinc-300 prose-th:text-zinc-100 prose-td:border-zinc-700 prose-th:border-zinc-700
          prose-li:text-zinc-300 prose-li:marker:text-zinc-600
          prose-hr:border-zinc-800">
          {/* Render markdown as plain text sections — full MDX rendering in Phase 6 */}
          {post.content.split("\n\n").map((block, i) => {
            if (block.startsWith("## ")) return <h2 key={i}>{block.slice(3)}</h2>;
            if (block.startsWith("### ")) return <h3 key={i}>{block.slice(4)}</h3>;
            if (block.startsWith("# ")) return null; // skip main title, already shown
            if (block.startsWith("```")) return (
              <pre key={i}><code>{block.replace(/```[^\n]*\n?/, "").replace(/```$/, "")}</code></pre>
            );
            if (block.startsWith("| ")) return (
              <div key={i} className="overflow-x-auto my-4">
                <table><tbody>
                  {block.split("\n").filter(r => !r.match(/^\|[-| ]+\|$/)).map((row, ri) => (
                    <tr key={ri}>{row.split("|").filter(Boolean).map((cell, ci) => (
                      <td key={ci} className="border border-zinc-700 px-3 py-1.5 text-sm">{cell.trim()}</td>
                    ))}</tr>
                  ))}
                </tbody></table>
              </div>
            );
            if (block.trim() === "") return null;
            return <p key={i}>{block.replace(/\*\*([^*]+)\*\*/g, "$1")}</p>;
          })}
        </div>
      </div>
    </div>
  );
}
