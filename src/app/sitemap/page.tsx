import type { Metadata } from "next";
import { HtmlSitemapPage } from "@/components/html-sitemap-page";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "HTML Sitemap",
  description: "Browse every Online Age Calculator tool, age guide and information page in one HTML sitemap with direct descriptive links.",
  path: "/sitemap",
});

export default function SitemapPage() {
  return <HtmlSitemapPage />;
}
