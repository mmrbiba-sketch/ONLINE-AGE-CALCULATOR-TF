import type { Metadata } from "next";
import { AgeDifferenceCalculator } from "@/components/age-difference-calculator";
import { CalculatorPage } from "@/components/calculator-page";
import { ageDifferencePageContent } from "@/lib/tool-page-content";

export const metadata: Metadata = {
  title: "Age Difference Calculator",
  description:
    "Compare two dates of birth to calculate a non-negative age difference in years, months, days, and total days.",
};

export default function AgeDifferenceCalculatorPage() {
  return (
    <CalculatorPage
      calculator={<AgeDifferenceCalculator />}
      keyword="age difference calculator"
      relatedCalculators={[
        {
          label: "Chronological Age Calculator",
          href: "/chronological-age-calculator",
        },
        { label: "Baby Age Calculator", href: "/baby-age-calculator" },
        { label: "School Age Calculator", href: "/school-age-calculator" },
      ]}
      sections={ageDifferencePageContent}
      subtitle="Compare two birth dates with this age difference calculator. See who is older and the exact non-negative interval in calendar years, months, days, and total days."
      title="Age Difference Calculator"
    />
  );
}
