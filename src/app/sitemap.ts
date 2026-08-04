import type { MetadataRoute } from "next";
import { siteConfig, gamesConfig, ruleSlugs } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const now = new Date();

  const corePages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/games`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/games/cognitive`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
  ];

  const gameDetailPages: MetadataRoute.Sitemap = gamesConfig.map((game) => ({
    url: `${baseUrl}/games/${game.category}/${game.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const rulePages: MetadataRoute.Sitemap = ruleSlugs.map((slug) => ({
    url: `${baseUrl}/rules/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  // NOTE: /play/* is intentionally excluded — those pages are noindex.

  return [...corePages, ...gameDetailPages, ...rulePages];
}
