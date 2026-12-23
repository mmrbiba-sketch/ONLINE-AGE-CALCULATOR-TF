import type { Metadata } from "next";
import { InformationPage } from "@/components/information-page";
import { informationPages } from "@/lib/information-pages";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Write for Us – Age Calculation Guides | AgeCalc",
  description: "Submit an original, accurate and relevant age-calculation article proposal for editorial review by AgeCalc owner Tahir Faheem. Clear guidance for contributors.",
  path: "/write-for-us",
});

export default function WriteForUsPage() {
  return (
    <InformationPage
      content={informationPages["write-for-us"]}
      path="/write-for-us"
    />
  );
}
