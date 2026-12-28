import type { Metadata } from "next";
import { HtmlSitemapPage } from "@/components/html-sitemap-page";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "HTML Sitemap | Online Age Calculator",
  description: "Browse every indexable Online Age Calculator calculator, age guide and information page in one complete HTML sitemap with direct descriptive links. Free and easy to browse.",
  path: "/sitemap",
});

export default function SitemapPage() {
  return <HtmlSitemapPage />;
}
