import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { byDateDesc, rfc822 } from "@/lib/posts";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const posts = (await getCollection("posts")).sort(byDateDesc);
  return rss({
    title: "S M Al Hasib — Writing",
    description: "Software engineering and other miscellaneous, by S M Al Hasib.",
    site: context.site ?? "https://smalhasib.com",
    items: posts.map((p) => ({
      title: p.data.title,
      link: `/writing/${p.id}`,
      pubDate: rfc822(p.data.date),
      description: p.data.excerpt,
      categories: p.data.tags,
    })),
  });
}
