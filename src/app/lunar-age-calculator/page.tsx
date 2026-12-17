import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { LunarAgeCalculator } from "@/components/lunar-age-calculator";
import { lunarPageContent } from "@/lib/korean-lunar-tire-page-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Lunar Age Calculator – Lunar Years & Moons | AgeCalc",
  description:
    "Explore exact calendar age alongside clearly labelled average lunar years and moon cycles for a useful lunar age estimate.",
  path: "/lunar-age-calculator",
});

export default function LunarAgeCalculatorPage() {
  return (
    <CalculatorPage
      calculator={<LunarAgeCalculator />}
      keyword="lunar age calculator"
      relatedCalculators={[
        { label: "Korean Age Calculator", href: "/korean-age-calculator" },
        { label: "Chronological Age Calculator", href: "/chronological-age-calculator" },
        { label: "Age Difference Calculator", href: "/age-difference-calculator" },
      ]}
      sections={lunarPageContent}
      subtitle="This lunar age calculator shows exact calendar age alongside average-based lunar years and a separate estimate of approximate moons lived. The averages are not calendar conversions."
      title="Lunar Age Calculator"
    />
  );
}
