import type { Metadata } from "next";
import { InformationPage } from "@/components/information-page";
import { informationPages } from "@/lib/information-pages";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy | Online Age Calculator",
  description: "Review how Online Age Calculator handles calculator inputs, browser storage, website requests, Google Fonts and optional email or WhatsApp contact. Your inputs stay private.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <InformationPage
      content={informationPages["privacy-policy"]}
      path="/privacy-policy"
    />
  );
}
