import type { Metadata } from "next";
import { HtmlSitemapPage } from "@/components/html-sitemap-page";

export const metadata: Metadata = {
  title: "HTML Sitemap",
  description:
    "Browse the AgeCalc calculator pages, age guides, and site information.",
};

export default function SitemapPage() {
  return <HtmlSitemapPage />;
}
