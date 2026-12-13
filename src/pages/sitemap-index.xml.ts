/*
<MODULE_CONTRACT>
<purpose>XML sitemap index endpoint — deterministic in dev and production, unlike build-only sitemap integrations.</purpose>
</MODULE_CONTRACT>
<CHANGE_SUMMARY>
  <item>Serve the sitemap index as an explicit static endpoint so the published discovery surface is inspectable during development.</item>
</CHANGE_SUMMARY>
*/

import type { APIRoute } from "astro";

const fallbackOrigin = "https://forge.warpgogol.com";

export const GET: APIRoute = ({ site }) => {
  const origin = site?.origin ?? fallbackOrigin;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${origin}/sitemap-0.xml</loc>
  </sitemap>
</sitemapindex>
`;

  return new Response(body, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
    },
  });
};
