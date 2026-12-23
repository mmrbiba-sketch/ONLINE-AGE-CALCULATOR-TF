import type { MetadataRoute } from "next";
import { sitePageEntries } from "@/lib/site-pages";

const siteOrigin = "https://onlineagecalculator.online";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePageEntries.map((page) => ({
    url: new URL(page.href, siteOrigin).toString(),
    lastModified: new Date("2026-12-23"),
    changeFrequency: page.href.startsWith("/blog/") ? "yearly" : "monthly",
    priority:
      page.href === "/"
        ? 1.0
        : page.href.startsWith("/blog/")
          ? 0.6
          : page.href === "/blog"
            ? 0.7
            : ["/baby-age-calculator","/school-age-calculator","/lunar-age-calculator","/pet-age-calculator","/tree-age-calculator","/korean-age-calculator","/tire-age-calculator","/chronological-age-calculator","/age-difference-calculator"].includes(page.href)
              ? 0.9
              : 0.3,
  }));
}
