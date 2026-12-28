import type { Metadata } from "next";
import { AgeDifferenceCalculator } from "@/components/age-difference-calculator";
import { CalculatorPage } from "@/components/calculator-page";
import { ageDifferencePageContent } from "@/lib/tool-page-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Age Difference Calculator – Compare Two Birth Dates | Online Age Calculator",
  description:
    "Compare two birth dates to find a non-negative difference in years, months and days, with each person's older-age relationship clearly shown.",
  path: "/age-difference-calculator",
});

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
      directAnswer="Quick answer: enter two birth dates and the calculator shows who is older and the exact age gap in years, months, days and total days."
      subtitle="Compare two birth dates with this age difference calculator. See who is older and the exact non-negative interval in calendar years, months, days, and total days."
      title="Age Difference Calculator"
    />
  );
}
