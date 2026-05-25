import { defineCollection } from "astro:content";
import { z } from "astro:schema";
import { glob } from "astro/loaders";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    date: z.string(), // display form, e.g. "2026.04.18"
    read: z.string(),
    tags: z.array(z.string()),
    excerpt: z.string(),
    // false => manual <H2 n=…> eyebrows; otherwise auto-numbered (.prose-mdx)
    numbered: z.boolean().optional(),
  }),
});

export const collections = { posts };
