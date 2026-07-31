import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface BlogMeta {
  slug: string;
  title: string;
  titleEn: string;
  date: string;
  readingTime: number;
  tags: string[];
  excerpt: string;
  excerptEn: string;
}

export interface BlogPost extends BlogMeta {
  content: string;
}

export function getAllPosts(): BlogMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"));
  return files
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
      const { data } = matter(raw);
      return {
        slug,
        title: data.title ?? slug,
        titleEn: data.titleEn ?? data.title ?? slug,
        date: data.date ?? "",
        readingTime: data.readingTime ?? 5,
        tags: data.tags ?? [],
        excerpt: data.excerpt ?? "",
        excerptEn: data.excerptEn ?? data.excerpt ?? "",
      } as BlogMeta;
    })
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}

export function getPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: data.title ?? slug,
    titleEn: data.titleEn ?? data.title ?? slug,
    date: data.date ?? "",
    readingTime: data.readingTime ?? 5,
    tags: data.tags ?? [],
    excerpt: data.excerpt ?? "",
    excerptEn: data.excerptEn ?? data.excerpt ?? "",
    content,
  };
}
