export interface Project {
  slug: string;
  title: { de: string; en: string };
  subtitle: { de: string; en: string };
  domain: string;
  tags: string[];
  problem: { de: string; en: string };
  challenge: { de: string; en: string };
  solution: { de: string; en: string };
  result: { de: string; en: string };
  githubUrl?: string;
  featured: boolean;
  order: number;
}

export interface BlogPost {
  slug: string;
  title: { de: string; en: string };
  excerpt: { de: string; en: string };
  date: string;
  readingTime: number;
  tags: string[];
}

export type Locale = "de" | "en";
