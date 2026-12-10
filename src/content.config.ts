/*
<MODULE_CONTRACT>
<purpose>Astro content collection definitions — the single entry contract through which structured content (the docs collection) enters the site. Every collection carries an explicit zod schema: undocumented content is a defect, not a convenience.</purpose>
<non-goals>
  <item>Do not render or transform content — this file declares shape only.</item>
  <item>Do not author content here — documents live in src/content/.</item>
</non-goals>
</MODULE_CONTRACT>
<CHANGE_SUMMARY>
  <item>Initial Compass v2 header authoring — no product-local RFC governs this change; the work is central WP-1 validation substance clearance under the business control plane.</item>
</CHANGE_SUMMARY>
*/

import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// ASTRO-002: every collection carries an explicit schema — undocumented
// content is a defect, not a convenience.
export const collections = {
  docs: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/docs" }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      order: z.number().optional(),
    }),
  }),
};
