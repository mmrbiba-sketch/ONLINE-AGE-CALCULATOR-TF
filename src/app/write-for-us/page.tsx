import type { Metadata } from "next";
import { InformationPage } from "@/components/information-page";
import { informationPages } from "@/lib/information-pages";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Write for Us – Age Calculation Guides",
  description: "Submit an original, accurate age-calculation article proposal for editorial review by Online Age Calculator owner Tahir Faheem.",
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
