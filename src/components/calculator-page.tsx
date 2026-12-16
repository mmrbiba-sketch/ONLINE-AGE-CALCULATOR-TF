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

type CalculatorPageProps = {
  title: string;
  keyword: string;
  subtitle: string;
  calculator: ReactNode;
  sections: CalculatorArticleSection[];
  relatedCalculators: RelatedCalculator[];
};

export function CalculatorPage({
  title,
  keyword,
  subtitle,
  calculator,
  sections,
  relatedCalculators,
}: CalculatorPageProps) {
  const breadcrumbItems = [
    { name: "Home", item: "https://onlineagecalculator.online/" },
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
              <li aria-current="page">{title}</li>
            </ol>
          </nav>
          <div className="hero-copy tool-page-hero-copy">
            <p className="eyebrow">
              <span aria-hidden="true">✦</span> A clear, calendar-based result
            </p>
            <h1 id="page-title">
              {title.replace(/ Calculator$/, "")}{" "}
              <span className="gradient-text">Calculator</span>
            </h1>
            <p className="hero-subtitle">{subtitle}</p>
            <span className="free-badge">
              <span aria-hidden="true">✓</span> 100% Free of Cost
            </span>
          </div>
          <div className="tool-page-calculator">{calculator}</div>
        </div>
      </section>

      <div className="tool-content">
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
          __html: JSON.stringify(breadcrumbStructuredData),
        }}
        type="application/ld+json"
      />
    </main>
  );
}
