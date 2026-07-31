import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { mdxComponents } from "@/components/mdx/MDXComponents";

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
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article", publishedTime: post.date },
  };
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
        {/* Back */}
        <Link href="/blog" className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm mb-10 group">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Alle Artikel
        </Link>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {post.tags.map((tag) => (
            <span key={tag} className="text-xs font-mono bg-zinc-800 text-zinc-400 border border-zinc-700 rounded-md px-2 py-0.5">
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-zinc-100 tracking-tight mb-4 leading-tight">
          {post.title}
        </h1>
        <p className="text-zinc-400 text-lg mb-8 leading-relaxed">{post.excerpt}</p>

        {/* Meta */}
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

        {/* MDX Content */}
        <article>
          <MDXRemote
            source={post.content}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [rehypeSlug],
              },
            }}
            components={mdxComponents}
          />
        </article>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-border flex items-center justify-between">
          <Link href="/blog" className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm group">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Alle Artikel
          </Link>
          <Link href="/contact" className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
            Frage oder Feedback →
          </Link>
        </div>
      </div>
    </div>
  );
}
