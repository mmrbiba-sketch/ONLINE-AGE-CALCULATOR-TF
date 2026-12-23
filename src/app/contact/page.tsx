import type { Metadata } from "next";
import { InformationPage } from "@/components/information-page";
import { informationPages } from "@/lib/information-pages";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact AgeCalc – Online Age Calculator Support",
  description: "Contact AgeCalc owner Tahir Faheem for calculator support, corrections or article proposals using the email and WhatsApp details below. Replies by email.",
  path: "/contact",
});

export default function ContactPage() {
  return <InformationPage content={informationPages.contact} path="/contact" />;
}
