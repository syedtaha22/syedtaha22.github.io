import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE = "https://syedtaha22.github.io";

// The blog is a separate site with its own sitemap, listed in public/robots.txt.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/` },
    { url: `${BASE}/projects/` },
    { url: `${BASE}/meridian/` },
    { url: `${BASE}/meristats/` },
  ];
}
