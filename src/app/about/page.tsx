import type { Metadata } from "next";
import { InformationPage } from "@/components/information-page";
import { informationPages } from "@/lib/information-pages";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About Online Age Calculator by Tahir Faheem",
  description: "Meet Online Age Calculator owner Tahir Faheem and learn how its calendar age tools, estimates, accuracy checks and updates work. Free, no sign-up.",
  path: "/about",
});

export default function AboutPage() {
  return <InformationPage content={informationPages.about} path="/about" />;
}
