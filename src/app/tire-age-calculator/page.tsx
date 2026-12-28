import type { Metadata } from "next";
import { CalculatorPage } from "@/components/calculator-page";
import { TireOnline Age Calculatorulator } from "@/components/tire-age-calculator";
import { tirePageContent } from "@/lib/korean-lunar-tire-page-content";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Tire Age Calculator – Read DOT Code & Tire Age | Online Age Calculator",
  description:
    "Read a tire DOT code and calculate the manufacture week and estimated age with clear limits. This tool does not judge tire safety. Free and instant to check.",
  path: "/tire-age-calculator",
});

export default function TireOnline Age CalculatorulatorPage() {
  return (
    <CalculatorPage
      calculator={<TireOnline Age Calculatorulator />}
      keyword="tire age calculator"
      relatedCalculators={[
        { label: "Chronological Age Calculator", href: "/chronological-age-calculator" },
        { label: "Lunar Age Calculator", href: "/lunar-age-calculator" },
      ]}
      sections={tirePageContent}
      directAnswer="Quick answer: the last four DOT digits give the tire manufacture week and year, for example 2319 means week 23 of 2019."
      subtitle="Use this tire age calculator to interpret the last four digits of a DOT date code and estimate calendar age from its production week. This is general date information, not a tire safety verdict."
      title="Tire Age Calculator"
    />
  );
}
