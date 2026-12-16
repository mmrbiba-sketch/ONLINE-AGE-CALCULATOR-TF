import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { LunarAgeCalculator } from "@/components/lunar-age-calculator";
import { lunarPageContent } from "@/lib/korean-lunar-tire-page-content";

export const metadata: Metadata = {
  title: "Lunar Age Calculator",
  description:
    "Calculate exact calendar age, average-based lunar years, and approximate moons lived as separate results.",
};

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
