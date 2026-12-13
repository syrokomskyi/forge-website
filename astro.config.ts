import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

// ASTRO-001 honesty: explicit site and output.
export default defineConfig({
  site: "https://forge.warpgogol.com",
  output: "static",
  integrations: [mdx()],
});
