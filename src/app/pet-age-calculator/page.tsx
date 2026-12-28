import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { PetOnline Age Calculatorulator } from "@/components/pet-age-calculator";
import { petPageContent } from "@/lib/pet-tree-page-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Pet Age Calculator – Dog & Cat Human Years | Online Age Calculator",
  description:
    "Estimate dog or cat human-equivalent age using simple size-aware stages. Compare results clearly and remember that pet estimates are not veterinary advice.",
  path: "/pet-age-calculator",
});

export default function PetOnline Age CalculatorulatorPage() {
  return (
    <CalculatorPage
      calculator={<PetOnline Age Calculatorulator />}
      keyword="pet age calculator"
      relatedCalculators={[
        { label: "Tree Age Calculator", href: "/tree-age-calculator" },
        { label: "Chronological Age Calculator", href: "/chronological-age-calculator" },
        { label: "Age Difference Calculator", href: "/age-difference-calculator" },
      ]}
      sections={petPageContent}
      directAnswer="Quick answer: enter your dog or cat age to estimate its human-equivalent age using size-aware stages; the result is an estimate, not veterinary advice."
      subtitle="Use this pet age calculator to estimate human-equivalent age for a dog or cat. Dog size changes the later-year estimate; breed and health vary, so every result is an estimate, not veterinary advice."
      title="Pet Age Calculator"
    />
  );
}
