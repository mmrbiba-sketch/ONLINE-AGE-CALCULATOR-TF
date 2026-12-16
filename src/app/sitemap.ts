import type { MetadataRoute } from "next";
import { sitePageEntries } from "@/lib/site-pages";

const siteOrigin = "https://onlineagecalculator.online";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePageEntries.map((page) => ({
    url: new URL(page.href, siteOrigin).toString(),
    lastModified: new Date("2026-12-16"),
    changeFrequency: page.href.startsWith("/blog/") ? "yearly" : "monthly",
    priority:
      page.href === "/"
        ? 1
        : page.href.startsWith("/blog/")
          ? 0.65
          : 0.8,
  }));
}
