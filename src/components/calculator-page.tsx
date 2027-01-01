import Link from "next/link";
import type { ReactNode } from "react";

export type CalculatorArticleSection = {
  id: string;
  title: string;
  paragraphs: string[];
};

export type RelatedCalculator = {
  label: string;
  href: string;
};


const relatedGuidesByKeyword: Record<string, RelatedCalculator[]> = {
  "baby age calculator": [
    { label: "Baby age in weeks and months guide", href: "/blog/baby-age-in-weeks-and-months" },
    { label: "How to check a child’s school starting age", href: "/blog/when-do-children-start-school" },
    { label: "How to calculate your age", href: "/blog/how-to-calculate-your-age" },
  ],
  "school age calculator": [
    { label: "How to check a child’s school starting age", href: "/blog/when-do-children-start-school" },
    { label: "Baby age in weeks and months guide", href: "/blog/baby-age-in-weeks-and-months" },
    { label: "Chronological age meaning and method", href: "/blog/chronological-age-explained" },
  ],
  "lunar age calculator": [
    { label: "Lunar age cycles and estimate guide", href: "/blog/lunar-age-explained" },
    { label: "Chronological age meaning and method", href: "/blog/chronological-age-explained" },
    { label: "Age calculation formulas explained", href: "/blog/age-calculation-formulas-explained" },
  ],
  "pet age calculator": [
    { label: "How to calculate a dog’s age", href: "/blog/how-to-calculate-dog-age" },
    { label: "How to calculate a cat’s age", href: "/blog/how-to-calculate-cat-age" },
    { label: "How to calculate your age", href: "/blog/how-to-calculate-your-age" },
  ],
  "tree age calculator": [
    { label: "How to estimate a tree’s age", href: "/blog/how-to-estimate-tree-age" },
    { label: "Age calculation formulas explained", href: "/blog/age-calculation-formulas-explained" },
    { label: "Age calculator vs. date calculator", href: "/blog/age-calculator-vs-date-calculator" },
  ],
  "korean age calculator": [
    { label: "Korean age system and legal-age guide", href: "/blog/korean-age-system-explained" },
    { label: "Chronological age meaning and method", href: "/blog/chronological-age-explained" },
    { label: "How leap-day birthdays affect age calculation", href: "/blog/leap-year-birthday-age-calculation" },
  ],
  "tire age calculator": [
    { label: "How to read a tire age code", href: "/blog/how-to-read-tire-age-code" },
    { label: "Age calculation formulas explained", href: "/blog/age-calculation-formulas-explained" },
    { label: "Age calculator vs. date calculator", href: "/blog/age-calculator-vs-date-calculator" },
  ],
  "chronological age calculator": [
    { label: "Chronological age meaning and method", href: "/blog/chronological-age-explained" },
    { label: "How to calculate your age", href: "/blog/how-to-calculate-your-age" },
    { label: "How old am I in days?", href: "/blog/how-old-am-i-in-days" },
    { label: "How old am I in weeks?", href: "/blog/how-old-am-i-in-weeks" },
    { label: "How old am I in months?", href: "/blog/how-old-am-i-in-months" },
    { label: "Age calculation formulas explained", href: "/blog/age-calculation-formulas-explained" },
  ],
  "age difference calculator": [
    { label: "Age difference between two people guide", href: "/blog/age-difference-between-two-people" },
    { label: "How to calculate your age", href: "/blog/how-to-calculate-your-age" },
    { label: "Age calculation formulas explained", href: "/blog/age-calculation-formulas-explained" },
    { label: "Age calculator vs. date calculator", href: "/blog/age-calculator-vs-date-calculator" },
    { label: "How leap-day birthdays affect age calculation", href: "/blog/leap-year-birthday-age-calculation" },
  ],
};

type CalculatorPageProps = {
  title: string;
  keyword: string;
  subtitle: string;
  directAnswer?: string;
  calculator: ReactNode;
  sections: CalculatorArticleSection[];
  relatedCalculators: RelatedCalculator[];
};

export function CalculatorPage({
  title,
  keyword,
  subtitle,
  directAnswer,
  calculator,
  sections,
  relatedCalculators,
}: CalculatorPageProps) {
  const breadcrumbItems = [
    { name: "Home", item: "https://onlineagecalculator.online/" },
    { name: "Online Age Calculator", item: "https://onlineagecalculator.online/" },
    {
      name: title,
      item: `https://onlineagecalculator.online/${keyword
        .toLowerCase()
        .replaceAll(" ", "-")}`,
    },
  ];
  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };
  const softwareStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: title,
    url: `https://onlineagecalculator.online/${keyword.toLowerCase().replaceAll(" ", "-")}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires a modern web browser",
    isAccessibleForFree: true,
    author: {
      "@type": "Person",
      name: "Tahir Faheem",
      url: "https://onlineagecalculator.online/about#tahir-faheem",
    },
    publisher: {
      "@type": "Organization",
      name: "Online Age Calculator",
      alternateName: "AgeCalc",
      url: "https://onlineagecalculator.online/",
      logo: "https://onlineagecalculator.online/apple-touch-icon.png",
      email: "supportwebmaster899@gmail.com",
    },
  };

  return (
    <main>
      <section aria-labelledby="page-title" className="hero-section tool-hero-section">
        <div aria-hidden="true" className="hero-pattern" />
        <div aria-hidden="true" className="hero-decorations">
          <span className="decoration-cake">🎂</span>
          <span className="decoration-calendar">🗓️</span>
          <span className="decoration-balloon decoration-balloon-one">🎈</span>
          <span className="decoration-balloon decoration-balloon-two">🎈</span>
          <span className="decoration-sparkle decoration-sparkle-one">✦</span>
          <span className="decoration-sparkle decoration-sparkle-two">✦</span>
        </div>
        <div className="hero-inner tool-page-hero-inner">
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/">Online Age Calculator</Link>
              </li>
              <li aria-current="page">{title}</li>
            </ol>
          </nav>
          <div className="hero-copy tool-page-hero-copy">
            <p className="eyebrow">
              <span aria-hidden="true">✦</span>{" "}
              {keyword === "tree age calculator"
                ? "A clear, labelled tree-age estimate"
                : "A clear, calendar-based result"}
            </p>
            <h1 id="page-title">
              {title.replace(/ Calculator$/, "")}{" "}
              <span className="gradient-text">Calculator</span>
            </h1>
            <p className="hero-subtitle">{subtitle}</p>
            {directAnswer && <p className="direct-answer">{directAnswer}</p>}
            <span className="free-badge">
              <span aria-hidden="true">✓</span> 100% Free of Cost
            </span>
          </div>
          <div className="tool-page-calculator">{calculator}</div>
        </div>
      </section>

      <div className="tool-content">
        <section aria-labelledby="example-table-title" className="content-section">
          <div className="content-copy">
            <p className="eyebrow">Worked example</p>
            <h2 id="example-table-title">{title} example at a glance</h2>
            <div className="blog-table-wrap">
              <table className="blog-table">
                <caption>What this calculator uses and what it returns</caption>
                <thead><tr><th scope="col">Part</th><th scope="col">Meaning</th></tr></thead>
                <tbody>
                  <tr><td>Input</td><td>{directAnswer ?? subtitle}</td></tr>
                  <tr><td>Method</td><td>Calendar dates are compared directly; estimates are labelled where a tool cannot give an exact calendar age.</td></tr>
                  <tr><td>Result</td><td>The result is shown in plain units so it can be checked against the dates entered.</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        {sections.map((section) => (
          <section
            aria-labelledby={`${section.id}-title`}
            className={`content-section ${section.id === "overview" || section.id === "formula" || section.id === "examples" || section.id === "details" || section.id === "applications" ? "tinted-section" : ""}`}
            id={section.id}
            key={section.id}
          >
            <div className="content-copy">
              <p className="eyebrow">{section.title}</p>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={`${section.id}-${index}`}>{paragraph}</p>
              ))}
            </div>
            {section.id === "more-calculators" && (
              <nav aria-label="Related calculators" className="related-calculators">
                <Link href="/">Online Age Calculator</Link>
                {(relatedGuidesByKeyword[keyword] ?? []).map((guide) => (
                  <Link href={guide.href} key={guide.href}>
                    {guide.label}
                  </Link>
                ))}
                {relatedCalculators.map((calculatorLink) => (
                  <Link href={calculatorLink.href} key={calculatorLink.href}>
                    {calculatorLink.label}
                  </Link>
                ))}
              </nav>
            )}
          </section>
        ))}
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbStructuredData, softwareStructuredData]),
        }}
        type="application/ld+json"
      />
    </main>
  );
}
