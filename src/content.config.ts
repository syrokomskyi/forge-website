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
