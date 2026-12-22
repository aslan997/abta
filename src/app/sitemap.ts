import type { MetadataRoute } from "next";

import { SITE_URL } from "@/data/site";

/** Update when page content meaningfully changes (a fixed date keeps builds deterministic). */
const LAST_UPDATED = new Date("2026-12-22");

const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/approach", priority: 0.8 },
  { path: "/about", priority: 0.8 },
  { path: "/locations", priority: 0.7 },
  { path: "/careers", priority: 0.6 },
  { path: "/contact", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly",
    priority,
  }));
}
