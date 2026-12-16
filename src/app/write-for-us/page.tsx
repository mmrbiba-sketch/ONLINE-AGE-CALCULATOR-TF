import type { Metadata } from "next";
import { InformationPage } from "@/components/information-page";
import { informationPages } from "@/lib/information-pages";

export const metadata: Metadata = {
  title: "Write for Us",
  description: informationPages["write-for-us"].description,
};

export default function WriteForUsPage() {
  return (
    <InformationPage
      content={informationPages["write-for-us"]}
      path="/write-for-us"
    />
  );
}
