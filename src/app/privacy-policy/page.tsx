import type { Metadata } from "next";
import { InformationPage } from "@/components/information-page";
import { informationPages } from "@/lib/information-pages";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: informationPages["privacy-policy"].description,
};

export default function PrivacyPolicyPage() {
  return (
    <InformationPage
      content={informationPages["privacy-policy"]}
      path="/privacy-policy"
    />
  );
}
