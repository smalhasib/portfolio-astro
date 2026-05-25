import { getCollection } from "astro:content";
import { byDateDesc, rfc822 } from "@/lib/posts";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const base = (context.site ?? new URL("https://smalhasib.com")).href.replace(/\/$/, "");
  const posts = (await getCollection("posts")).sort(byDateDesc);
  const urls = [
    { loc: `${base}/`, lastmod: new Date() },
    ...posts.map((p) => ({ loc: `${base}/writing/${p.id}`, lastmod: rfc822(p.data.date) })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod.toISOString()}</lastmod></url>`).join("\n")}
</urlset>`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
