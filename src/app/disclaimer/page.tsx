import type { Metadata } from "next";
import { InformationPage } from "@/components/information-page";
import { informationPages } from "@/lib/information-pages";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Disclaimer",
  description: "Understand the limits of exact calendar calculations and lunar, pet, tree and tire estimates before using Online Age Calculator results.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <InformationPage content={informationPages.disclaimer} path="/disclaimer" />
  );
}
