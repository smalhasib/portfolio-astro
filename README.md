# smalhasib.com — Astro

Personal portfolio + blog for **S M Al Hasib** — full-stack / AI software engineer.
Astro port of the Next.js site; identical **cream + cartoon** design (warm paper
canvas, thick ink outlines, hard offset shadows, sticker UI, animated
cursor-tracking mascot, doodles, full dark mode).

## Stack

- **Astro** (static output) + **TypeScript**
- Hand-authored design-system CSS (`src/styles/global.css`, `src/styles/post.css`)
- **MDX** blog via `@astrojs/mdx` + content collections; syntax highlighting by
  **Shiki** through `rehype-pretty-code`
- Fonts self-hosted via **Fontsource** (Fredoka / Nunito / JetBrains Mono variable)
- Interactivity = small vanilla `<script>` islands (no UI framework)
- Deploy: **Vercel** (auto-detects Astro)

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # -> dist/
npm run preview  # serve the build
```

## Project layout

```
src/
  layouts/Base.astro       html/head, fonts, theme pre-paint, theme toggle
  pages/
    index.astro            single-page landing
    writing/[slug].astro   MDX post route
    rss.xml.ts             RSS feed
    sitemap.xml.ts         sitemap
  components/              Hero, Work, About, Writing, Contact, Nav, Mascot,
    ThemeToggle, Doodle, SectionDoodles
    post/                  H2, Cover, Compare, CompareCol, CRow, Callout,
                           PullQuote, StickyNote
  content/posts/           blog posts (.mdx) + content config
  styles/                  global.css + post.css
  lib/data.ts              site content
public/cv/                 downloadable CV
```

## Writing a post

Drop a `.mdx` file in `src/content/posts/` with frontmatter:

```mdx
---
title: "Post title"
date: "2026.04.18"
read: "9 min"
tags: ["RAG", "Latency"]
excerpt: "One-line summary for the listing + meta."
numbered: false   # optional: use manual <H2 n=…> eyebrows
---

<H2 id="intro" n="01 · context" doodle="star">A heading</H2>

Body in Markdown. Components: <Callout type="tip" badge="good idea">…</Callout>,
<PullQuote>…</PullQuote>, <Cover .../>, <Compare><CompareCol>…</CompareCol></Compare>.
```

Appears automatically in the homepage listing, RSS, and sitemap.

## Deploy

Import on [Vercel](https://vercel.com) — it auto-detects Astro (`astro build`,
output `dist/`). Pushes to `main` ship to production; branches get previews. No
GitHub Actions required.
