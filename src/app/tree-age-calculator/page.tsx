import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { TreeAgeCalculator } from "@/components/tree-age-calculator";
import { treePageContent } from "@/lib/pet-tree-page-content";

export const metadata: Metadata = {
  title: "Tree Age Calculator",
  description:
    "Estimate a tree age range from trunk circumference, diameter in inches, and a user-selected example growth-factor band.",
};

export default function TreeAgeCalculatorPage() {
  return (
    <CalculatorPage
      calculator={<TreeAgeCalculator />}
      keyword="tree age calculator"
      relatedCalculators={[
        { label: "Pet Age Calculator", href: "/pet-age-calculator" },
        { label: "Chronological Age Calculator", href: "/chronological-age-calculator" },
        { label: "Lunar Age Calculator", href: "/lunar-age-calculator" },
      ]}
      sections={treePageContent}
      subtitle="This tree age calculator estimates an age range from circumference measured at 1.4 metres, converted to diameter in inches, and a growth-factor band you choose. Results are estimates only."
      title="Tree Age Calculator"
    />
  );
}
