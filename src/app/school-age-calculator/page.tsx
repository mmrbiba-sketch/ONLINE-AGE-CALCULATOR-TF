import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { SchoolAgeCalculator } from "@/components/school-age-calculator";
import { schoolPageContent } from "@/lib/tool-page-content";

export const metadata: Metadata = {
  title: "School Age Calculator",
  description:
    "Find exact age on an editable school cutoff date and check a user-selected minimum age without making grade-placement claims.",
};

export default function SchoolAgeCalculatorPage() {
  return (
    <CalculatorPage
      calculator={<SchoolAgeCalculator />}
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
      subtitle="Calculate a child’s exact age on an editable cutoff date and compare it with a minimum age you select. Cutoff rules vary by location."
      title="School Age Calculator"
    />
  );
}
