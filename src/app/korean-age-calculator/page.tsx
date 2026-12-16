import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { KoreanAgeCalculator } from "@/components/korean-age-calculator";
import { koreanPageContent } from "@/lib/korean-lunar-tire-page-content";

export const metadata: Metadata = {
  title: "Korean Age Calculator",
  description:
    "Compare international age and traditional Korean counting age with clear labels, calendar dates, and the official-age distinction.",
};

export default function KoreanAgeCalculatorPage() {
  return (
    <CalculatorPage
      calculator={<KoreanAgeCalculator />}
      keyword="korean age calculator"
      relatedCalculators={[
        { label: "Chronological Age Calculator", href: "/chronological-age-calculator" },
        { label: "Lunar Age Calculator", href: "/lunar-age-calculator" },
        { label: "Age Difference Calculator", href: "/age-difference-calculator" },
      ]}
      sections={koreanPageContent}
      subtitle="Use this Korean age calculator to compare exact international age with traditional Korean counting age. Since 28 June 2023, South Korea's legal and official age is international age; traditional counting age is cultural only, never legal."
      title="Korean Age Calculator"
    />
  );
}
