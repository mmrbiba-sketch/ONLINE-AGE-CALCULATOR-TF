import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { ChronologicalOnline Age Calculatorulator } from "@/components/chronological-age-calculator";
import { chronologicalPageContent } from "@/lib/tool-page-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Chronological Age Calculator – Years, Months & Days | Online Age Calculator",
  description:
    "Calculate chronological age from birth date to a chosen date in years, months and days, with total days, weeks and birthday details. Free and instant.",
  path: "/chronological-age-calculator",
});

export default function ChronologicalOnline Age CalculatorulatorPage() {
  return (
    <CalculatorPage
      calculator={<ChronologicalOnline Age Calculatorulator />}
      keyword="chronological age calculator"
      relatedCalculators={[
        { label: "Age Difference Calculator", href: "/age-difference-calculator" },
        { label: "Baby Age Calculator", href: "/baby-age-calculator" },
        { label: "School Age Calculator", href: "/school-age-calculator" },
      ]}
      sections={chronologicalPageContent}
      directAnswer="Quick answer: chronological age is the exact calendar time from your birth date to a chosen date, shown in completed years, months and days."
      subtitle="Use this chronological age calculator to find calendar age, total days and weeks lived, your next birthday, and the weekday you were born."
      title="Chronological Age Calculator"
    />
  );
}
