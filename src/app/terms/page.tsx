import type { Metadata } from "next";
import { InformationPage } from "@/components/information-page";
import { informationPages } from "@/lib/information-pages";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: informationPages.terms.description,
};

export default function TermsPage() {
  return <InformationPage content={informationPages.terms} path="/terms" />;
}
