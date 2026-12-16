import type { Metadata } from "next";
import { InformationPage } from "@/components/information-page";
import { informationPages } from "@/lib/information-pages";

export const metadata: Metadata = {
  title: "Contact AgeCalc",
  description: informationPages.contact.description,
};

export default function ContactPage() {
  return <InformationPage content={informationPages.contact} path="/contact" />;
}
