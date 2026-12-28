import type { Metadata } from "next";
import { InformationPage } from "@/components/information-page";
import { informationPages } from "@/lib/information-pages";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About Online Age Calculator – Online Age Calculator by Tahir Faheem",
  description: "Meet Online Age Calculator owner and creator Tahir Faheem, learn how the site calculates ages and handles estimate tools, accuracy and updates. Free, with no sign-up needed.",
  path: "/about",
});

export default function AboutPage() {
  return <InformationPage content={informationPages.about} path="/about" />;
}
