import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

// ASTRO-001 honesty: explicit site and output.
export default defineConfig({
  site: "https://forge.warpgogol.com",
  output: "static",
  integrations: [mdx()],
  markdown: {
    shikiConfig: {
      // github-dark (the shiki default) renders comments at #6a737d on #24292e —
      // 3.05:1, below WCAG AA. github-dark-default is the modern GitHub palette
      // whose comment token passes AA on its own background.
      theme: "github-dark-default",
    },
  },
});
