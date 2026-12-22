/*
<MODULE_CONTRACT>
<purpose>Astro content collections contract — the single entry definition through which structured content enters the site. Every exported collection carries an explicit zod schema: undocumented content is a defect, not a convenience.</purpose>
<non-goals>
  <item>Do not render or transform content — this file declares shape only.</item>
  <item>Do not author content here — documents live in src/content/.</item>
</non-goals>
</MODULE_CONTRACT>
<CHANGE_SUMMARY>
  <item>Initial Compass v2 header authoring — no product-local RFC governs this change; the work is central WP-1 validation substance clearance under the business control plane.</item>
  <item>Move to the non-deprecated astro/zod import and add documentation metadata used by the static docs index.</item>
  <item>Require a license document URL for research structured data alongside the human-readable license label.</item>
</CHANGE_SUMMARY>
*/

import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

// ASTRO-002: every collection carries an explicit schema — undocumented
// content is a defect, not a convenience.
export const collections = {
  docs: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/docs" }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      order: z.number(),
      section: z.string().default("Reference"),
    }),
  }),
  research: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/research" }),
    schema: z.object({
      title: z.string(),
      subtitle: z.string(),
      description: z.string(),
      abstract: z.string(),
      order: z.number(),
      publicationDate: z.coerce.date(),
      version: z.string(),
      status: z.enum(["preprint", "accepted", "published"]),
      authors: z.array(
        z.object({
          name: z.string(),
          orcid: z.url().optional(),
          affiliation: z.string().optional(),
        }),
      ),
      doi: z.string(),
      conceptDoi: z.string().optional(),
      zenodoUrl: z.url(),
      pdfUrl: z.url(),
      dataUrl: z.url(),
      license: z.string(),
      licenseUrl: z.url(),
      keywords: z.array(z.string()),
      softwareScope: z.string(),
      studiedSoftware: z.object({
        name: z.string(),
        version: z.string(),
        url: z.url(),
      }),
      bibtex: z.string(),
    }),
  }),
};
