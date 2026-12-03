import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";

// ASTRO-001 honesty: explicit site and output — never inherited defaults.
// Set `site` to the production origin; the sitemap integration requires it.
export default defineConfig({
  site: "https://syrokomskyi.github.io",
  base: "/forge-website",
  output: "static",
  integrations: [sitemap(), mdx()],
});
