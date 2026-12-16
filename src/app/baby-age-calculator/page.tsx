import type { Metadata } from "next";
import { BabyAgeCalculator } from "@/components/baby-age-calculator";
import { CalculatorPage } from "@/components/calculator-page";
import { babyPageContent } from "@/lib/tool-page-content";

export const metadata: Metadata = {
  title: "Baby Age Calculator",
  description:
    "Calculate a baby's age in months and days, weeks and days, with an optional due-date corrected age.",
};

export default function BabyAgeCalculatorPage() {
  return (
    <CalculatorPage
      calculator={<BabyAgeCalculator />}
      keyword="baby age calculator"
      relatedCalculators={[
        {
          label: "Chronological Age Calculator",
          href: "/chronological-age-calculator",
        },
        { label: "Age Difference Calculator", href: "/age-difference-calculator" },
        { label: "School Age Calculator", href: "/school-age-calculator" },
      ]}
      sections={babyPageContent}
      subtitle="Use this baby age calculator for actual age in months and days or weeks and days, plus an optional, clearly labelled due-date corrected age."
      title="Baby Age Calculator"
    />
  );
}
