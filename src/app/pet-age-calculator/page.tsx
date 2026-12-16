import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { PetAgeCalculator } from "@/components/pet-age-calculator";
import { petPageContent } from "@/lib/pet-tree-page-content";

export const metadata: Metadata = {
  title: "Pet Age Calculator",
  description:
    "Estimate dog or cat human-equivalent age using staged, size-aware guidance. Results are estimates, not veterinary advice.",
};

export default function PetAgeCalculatorPage() {
  return (
    <CalculatorPage
      calculator={<PetAgeCalculator />}
      keyword="pet age calculator"
      relatedCalculators={[
        { label: "Tree Age Calculator", href: "/tree-age-calculator" },
        { label: "Chronological Age Calculator", href: "/chronological-age-calculator" },
        { label: "Age Difference Calculator", href: "/age-difference-calculator" },
      ]}
      sections={petPageContent}
      subtitle="Use this pet age calculator to estimate human-equivalent age for a dog or cat. Dog size changes the later-year estimate; breed and health vary, so every result is an estimate, not veterinary advice."
      title="Pet Age Calculator"
    />
  );
}
