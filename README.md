# Claudio Mondillo — Portfolio Website

Personal portfolio website for Claudio Mondillo, Senior Integration & AI Engineer based in Zürich.

**Live:** https://claudio-portfolio-ten.vercel.app

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Font:** Geist (Vercel)
- **Icons:** Lucide React
- **Blog:** MDX with gray-matter
- **Deployment:** Vercel

---

## Project Structure

```
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout (font, metadata, Nav, Footer)
│   ├── page.tsx                # Home page
│   ├── projects/
│   │   ├── page.tsx            # All projects
│   │   └── [slug]/page.tsx     # Project detail
│   ├── blog/
│   │   ├── page.tsx            # Blog listing
│   │   └── [slug]/page.tsx     # Blog post (MDX)
│   ├── contact/page.tsx        # Contact form
│   ├── sitemap.ts              # Auto-generated sitemap
│   └── robots.ts               # robots.txt
├── components/
│   ├── Nav.tsx                 # Sticky navigation + language toggle
│   ├── Footer.tsx              # Footer with social links
│   ├── HeroSection.tsx         # Animated hero section
│   ├── AboutSection.tsx        # About / mindset section
│   ├── SkillsSection.tsx       # 6-domain skill landscape
│   ├── ProcessSection.tsx      # 10-step animated process timeline
│   ├── ProjectsSection.tsx     # Project cards grid
│   ├── CTASection.tsx          # Call to action
│   ├── ContactForm.tsx         # Contact form with Formspree
│   ├── diagrams/
│   │   ├── ArchDiagram.tsx     # Reusable architecture diagram component
│   │   └── diagrams.ts         # Diagram configs for all 6 projects
│   └── icons/
│       └── SocialIcons.tsx     # GitHub + LinkedIn SVG icons
├── lib/
│   ├── projects.ts             # All 6 project data (bilingual DE/EN)
│   ├── blog.ts                 # MDX blog reader
│   └── utils.ts                # cn() helper
├── content/
│   └── blog/                   # MDX blog articles
├── types/
│   └── index.ts                # TypeScript types
└── public/                     # Static assets
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:3000

# Build for production
npm run build

# Start production server
npm start
```

---

## Adding Content

### New Project

Edit `lib/projects.ts` — add a new entry to the `projects` array with bilingual content (`de`/`en`) and a corresponding diagram in `components/diagrams/diagrams.ts`.

### New Blog Article

Create a new `.mdx` file in `content/blog/` with this frontmatter:

```mdx
---
title: "Artikel-Titel auf Deutsch"
titleEn: "Article Title in English"
date: "2026-01-01"
readingTime: 8
tags: ["Tag1", "Tag2"]
excerpt: "Kurzbeschreibung auf Deutsch."
excerptEn: "Short description in English."
---

# Artikel-Titel

Content here...
```

### Custom Domain

Set the `NEXT_PUBLIC_SITE_URL` environment variable in Vercel:

```
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

---

## Contact Form

The contact form uses [Formspree](https://formspree.io). To connect your own account:

1. Create a free account at formspree.io
2. Create a new form and copy your endpoint ID
3. Replace the URL in `components/ContactForm.tsx`:
   ```ts
   const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", ...
   ```

---

## Deployment

The site is deployed on Vercel with automatic deployments on every push to `main`.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/cmondillo/claudio-portfolio)

---

## Future Improvements

- [ ] Full DE/EN i18n via `next-intl`
- [ ] OG image generation per page
- [ ] Real photo in About section
- [ ] 6 demo project repos linked from project pages
- [ ] More blog articles
- [ ] Lighthouse score verification post-domain
