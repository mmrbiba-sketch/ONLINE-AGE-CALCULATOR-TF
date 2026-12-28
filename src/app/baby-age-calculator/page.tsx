import type { Metadata } from "next";
import { BabyOnline Age Calculatorulator } from "@/components/baby-age-calculator";
import { CalculatorPage } from "@/components/calculator-page";
import { babyPageContent } from "@/lib/tool-page-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Baby Age Calculator – Months, Weeks & Corrected Age | Online Age Calculator",
  description:
    "Calculate baby age in months and weeks, plus corrected age for premature births. Enter birth and due dates for a clear instant result. Free and private.",
  path: "/baby-age-calculator",
});

export default function BabyOnline Age CalculatorulatorPage() {
  return (
    <CalculatorPage
      calculator={<BabyOnline Age Calculatorulator />}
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
      directAnswer="Quick answer: enter your baby's birth date to see exact age in months, weeks and days, plus corrected age from the due date if your baby was premature."
      subtitle="Use this baby age calculator for actual age in months and days or weeks and days, plus an optional, clearly labelled due-date corrected age."
      title="Baby Age Calculator"
    />
  );
}
