import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { TreeOnline Age Calculatorulator } from "@/components/tree-age-calculator";
import { treePageContent } from "@/lib/pet-tree-page-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Tree Age Calculator – Age from Circumference | Online Age Calculator",
  description:
    "Estimate tree age from trunk circumference or diameter and a selected growth-factor band for a clear range, not a definitive biological measurement.",
  path: "/tree-age-calculator",
});

export default function TreeOnline Age CalculatorulatorPage() {
  return (
    <CalculatorPage
      calculator={<TreeOnline Age Calculatorulator />}
      keyword="tree age calculator"
      relatedCalculators={[
        { label: "Pet Age Calculator", href: "/pet-age-calculator" },
        { label: "Chronological Age Calculator", href: "/chronological-age-calculator" },
        { label: "Lunar Age Calculator", href: "/lunar-age-calculator" },
      ]}
      sections={treePageContent}
      directAnswer="Quick answer: measure the trunk circumference at 1.4 metres to estimate a tree age range from diameter and a growth-factor band."
      subtitle="This tree age calculator estimates an age range from circumference measured at 1.4 metres, converted to diameter in inches, and a growth-factor band you choose. Results are estimates only."
      title="Tree Age Calculator"
    />
  );
}
