import type { Metadata } from "next";
import { InformationPage } from "@/components/information-page";
import { informationPages } from "@/lib/information-pages";

export const metadata: Metadata = {
  title: "About AgeCalc",
  description: informationPages.about.description,
};

export default function AboutPage() {
  return <InformationPage content={informationPages.about} path="/about" />;
}
