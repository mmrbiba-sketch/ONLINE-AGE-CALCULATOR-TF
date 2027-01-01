import type { MetadataRoute } from "next";
import { sitePageEntries } from "@/lib/site-pages";

const siteOrigin = "https://onlineagecalculator.online";

// Page-specific last-modified dates. Pages changed in the 1 January 2027
// improvement batch carry that date; blog guides were updated then too
// (related-guide links and illustration name). Other pages keep the date of
// the 28 December 2026 full-name update. No date is claimed for a change
// that did not happen.
const lastModifiedByPath: Record<string, string> = {
  "/": "2027-01-01",
  "/blog": "2027-01-01",
  "/about": "2027-01-01",
  "/contact": "2027-01-01",
  "/privacy-policy": "2027-01-01",
  "/terms": "2027-01-01",
  "/disclaimer": "2027-01-01",
  "/write-for-us": "2027-01-01",
  "/sitemap": "2027-01-01",
  "/baby-age-calculator": "2027-01-01",
  "/school-age-calculator": "2027-01-01",
  "/lunar-age-calculator": "2027-01-01",
  "/pet-age-calculator": "2027-01-01",
  "/tree-age-calculator": "2027-01-01",
  "/korean-age-calculator": "2027-01-01",
  "/tire-age-calculator": "2027-01-01",
  "/chronological-age-calculator": "2027-01-01",
  "/age-difference-calculator": "2027-01-01",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePageEntries.map((page) => ({
    url: new URL(page.href, siteOrigin).toString(),
    lastModified: new Date(
      lastModifiedByPath[page.href] ??
        (page.href.startsWith("/blog/") ? "2027-01-01" : "2026-12-28"),
    ),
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
