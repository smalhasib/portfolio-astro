import type { CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;

// "2026.04.18" -> sortable number, newest first
export const dateNum = (d: string) => Number(d.replace(/\./g, ""));
export const byDateDesc = (a: Post, b: Post) => dateNum(b.data.date) - dateNum(a.data.date);

// TOC from `## ` markdown headings and <H2 id="…">…</H2> components (flagship).
export function buildToc(body: string): { id: string; text: string }[] {
  const slugify = (s: string) =>
    s.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-");
  const out: { id: string; text: string }[] = [];
  for (const l of body.split("\n")) {
    const h2 = l.match(/^<H2[^>]*\bid="([^"]+)"[^>]*>([^<]+)/);
    if (h2) {
      out.push({ id: h2[1], text: h2[2].trim() });
      continue;
    }
    if (/^##\s+/.test(l)) {
      const text = l.replace(/^##\s+/, "").trim();
      out.push({ id: slugify(text), text });
    }
  }
  return out;
}

export function rfc822(date: string) {
  const [y, m, d] = date.split(".").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}
