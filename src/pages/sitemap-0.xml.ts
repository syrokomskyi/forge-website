/*
<MODULE_CONTRACT>
<purpose>XML sitemap endpoint — enumerates the canonical human-readable HTML routes from the typed documentation collection and explicit static route inventory.</purpose>
<non-goals>
  <item>Do not enumerate redirects, 404 pages, machine artifacts, or noindex compatibility routes.</item>
</non-goals>
</MODULE_CONTRACT>
<CHANGE_SUMMARY>
  <item>Serve a deterministic sitemap in dev and production from the same typed content source as the documentation index.</item>
</CHANGE_SUMMARY>
*/

import { getCollection } from "astro:content";
import type { APIRoute } from "astro";

const fallbackOrigin = "https://forge.warpgogol.com";

const escapeXml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

export const GET: APIRoute = async ({ site }) => {
  const origin = site?.origin ?? fallbackOrigin;
  const docs = (await getCollection("docs")).sort((a, b) => a.data.order - b.data.order);
  const research = (await getCollection("research")).sort((a, b) => a.data.order - b.data.order);
  const paths = [
    "/",
    "/docs/",
    ...docs.map((entry) => `/docs/${entry.id}/`),
    "/research/",
    ...research.map((entry) => `/research/${entry.id}/`),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${escapeXml(`${origin}${path}`)}</loc></url>`).join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
    },
  });
};
