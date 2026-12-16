import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { TireAgeCalculator } from "@/components/tire-age-calculator";
import { tirePageContent } from "@/lib/korean-lunar-tire-page-content";

export const metadata: Metadata = {
  title: "Tire Age Calculator",
  description:
    "Decode the last four digits of a tire DOT date code and calculate a week-based calendar age estimate.",
};

export default function TireAgeCalculatorPage() {
  return (
    <CalculatorPage
      calculator={<TireAgeCalculator />}
      keyword="tire age calculator"
      relatedCalculators={[
        { label: "Chronological Age Calculator", href: "/chronological-age-calculator" },
        { label: "Lunar Age Calculator", href: "/lunar-age-calculator" },
        { label: "Online Age Calculator", href: "/" },
      ]}
      sections={tirePageContent}
      subtitle="Use this tire age calculator to interpret the last four digits of a DOT date code and estimate calendar age from its production week. This is general date information, not a tire safety verdict."
      title="Tire Age Calculator"
    />
  );
}
