import type { Metadata } from "next";
import { InformationPage } from "@/components/information-page";
import { informationPages } from "@/lib/information-pages";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Terms of Use | Online Age Calculator",
  description: "Read the terms for using Online Age Calculator calculators and guides, including accurate-date responsibilities, estimate limits and permitted use. Free tools, clear limits.",
  path: "/terms",
});

export default function TermsPage() {
  return <InformationPage content={informationPages.terms} path="/terms" />;
}
