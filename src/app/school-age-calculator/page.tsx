import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { SchoolOnline Age Calculatorulator } from "@/components/school-age-calculator";
import { schoolPageContent } from "@/lib/tool-page-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "School Age Calculator – Check School Starting Age | Online Age Calculator",
  description:
    "Check a child's age on an editable school cutoff date and compare it with a chosen minimum age for clear, non-binding planning. Free, instant and private.",
  path: "/school-age-calculator",
});

export default function SchoolOnline Age CalculatorulatorPage() {
  return (
    <CalculatorPage
      calculator={<SchoolOnline Age Calculatorulator />}
      keyword="school age calculator"
      relatedCalculators={[
        {
          label: "Chronological Age Calculator",
          href: "/chronological-age-calculator",
        },
        { label: "Age Difference Calculator", href: "/age-difference-calculator" },
        { label: "Baby Age Calculator", href: "/baby-age-calculator" },
      ]}
      sections={schoolPageContent}
      directAnswer="Quick answer: enter your child's birth date and a school cutoff date to see their exact age on that date and compare it with a minimum age."
      subtitle="Calculate a child’s exact age on an editable cutoff date and compare it with a minimum age you select. Cutoff rules vary by location."
      title="School Age Calculator"
    />
  );
}
