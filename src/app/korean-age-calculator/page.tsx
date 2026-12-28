import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { KoreanOnline Age Calculatorulator } from "@/components/korean-age-calculator";
import { koreanPageContent } from "@/lib/korean-lunar-tire-page-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Korean Age Calculator – Korean vs International Age | Online Age Calculator",
  description:
    "Compare Korean counting age with international age using clear calendar dates and understand the current legal-age distinction. Free, instant and clear.",
  path: "/korean-age-calculator",
});

export default function KoreanOnline Age CalculatorulatorPage() {
  return (
    <CalculatorPage
      calculator={<KoreanOnline Age Calculatorulator />}
      keyword="korean age calculator"
      relatedCalculators={[
        { label: "Chronological Age Calculator", href: "/chronological-age-calculator" },
        { label: "Lunar Age Calculator", href: "/lunar-age-calculator" },
        { label: "Age Difference Calculator", href: "/age-difference-calculator" },
      ]}
      sections={koreanPageContent}
      directAnswer="Quick answer: Korean counting age adds a year at New Year and starts at one at birth, while international age counts completed years from the birth date."
      subtitle="Use this Korean age calculator to compare exact international age with traditional Korean counting age. Since 28 June 2023, South Korea's legal and official age is international age; traditional counting age is cultural only, never legal."
      title="Korean Age Calculator"
    />
  );
}
