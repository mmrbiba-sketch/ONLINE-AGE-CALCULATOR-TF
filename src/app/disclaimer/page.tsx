import type { Metadata } from "next";
import { InformationPage } from "@/components/information-page";
import { informationPages } from "@/lib/information-pages";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: informationPages.disclaimer.description,
};

export default function DisclaimerPage() {
  return (
    <InformationPage content={informationPages.disclaimer} path="/disclaimer" />
  );
}
