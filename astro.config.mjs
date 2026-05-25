import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";

const prettyCode = [
  rehypePrettyCode,
  { theme: "github-dark-default", keepBackground: false, defaultLang: "plaintext" },
];

// https://astro.build
export default defineConfig({
  site: "https://smalhasib.com",
  integrations: [mdx()],
  markdown: {
    // Disable Astro's built-in Shiki; use rehype-pretty-code so MDX code blocks
    // produce the same figure/data-line structure the cream-cartoon CSS targets.
    syntaxHighlight: false,
    rehypePlugins: [rehypeSlug, prettyCode],
  },
});
