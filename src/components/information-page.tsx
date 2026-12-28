import Link from "next/link";
import type { InformationPageContent } from "@/lib/information-pages";

type InformationPageProps = {
  content: InformationPageContent;
  path: string;
};

export function InformationPage({ content, path }: InformationPageProps) {
  const pageUrl = `https://onlineagecalculator.online${path}`;
  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://onlineagecalculator.online/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: content.title,
        item: pageUrl,
      },
    ],
  };
  const webPageStructuredData = {
    "@context": "https://schema.org",
    "@type": path === "/about" ? "AboutPage" : path === "/contact" ? "ContactPage" : "WebPage",
    name: content.title,
    description: content.description,
    url: pageUrl,
    isPartOf: { "@type": "WebSite", name: "Online Age Calculator", alternateName: "AgeCalc", url: "https://onlineagecalculator.online/" },
    publisher: { "@type": "Organization", name: "Online Age Calculator", alternateName: "AgeCalc", url: "https://onlineagecalculator.online/", logo: "https://onlineagecalculator.online/apple-touch-icon.png", email: "supportwebmaster899@gmail.com" },
  };
  const pageStructuredData =
    path === "/about"
      ? [
          breadcrumbStructuredData,
          webPageStructuredData,
          {
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Tahir Faheem",
            url: "https://onlineagecalculator.online/about#tahir-faheem",
            jobTitle: "Owner and creator",
            worksFor: {
              "@type": "Organization",
              name: "Online Age Calculator",
              alternateName: "AgeCalc",
              url: "https://onlineagecalculator.online/",
            },
          },
        ]
      : [breadcrumbStructuredData, webPageStructuredData];

  return (
    <main>
      <section
        aria-labelledby="information-page-title"
        className="hero-section simple-page-hero"
      >
        <div aria-hidden="true" className="hero-pattern" />
        <div className="hero-inner simple-page-inner">
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">{content.title}</li>
            </ol>
          </nav>
          <div className="hero-copy simple-page-hero-copy">
            <p className="eyebrow">
              <span aria-hidden="true">✦</span> Online Age Calculator information
            </p>
            <h1 id="information-page-title">{content.title}</h1>
            <p className="hero-subtitle">{content.description}</p>
          </div>
        </div>
      </section>

      <div className="content-section tinted-section site-page-content">
        <article className="site-page-article">
          {["/privacy-policy", "/terms", "/disclaimer"].includes(path) && (
            <p className="information-last-updated">
              <strong>Last updated:</strong> 17 December 2026
            </p>
          )}
          {content.sections.map((section, index) => {
            const headingId = `information-section-${index}`;
            return (
              <section
                aria-labelledby={headingId}
                key={section.heading}
                id={section.heading === "Tahir Faheem" ? "tahir-faheem" : undefined}
              >
                <h2 id={headingId}>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            );
          })}

          {(content.showEmail || content.showWhatsApp) && (
            <address className="site-contact-card">
              <h2>Contact Tahir Faheem</h2>
              {content.showEmail && (
                <a href="mailto:supportwebmaster899@gmail.com">
                  supportwebmaster899@gmail.com
                </a>
              )}
              {content.showWhatsApp && (
                <a
                  href="https://api.whatsapp.com/send?phone=923014077533"
                  rel="noreferrer"
                  target="_blank"
                >
                  WhatsApp support
                </a>
              )}
            </address>
          )}

          <nav aria-label="Explore Online Age Calculator" className="site-page-links">
            <h2>Explore Online Age Calculator</h2>
            <Link href="/">Online Age Calculator</Link>
            <Link href="/blog">Online Age Calculator Blog</Link>
            <Link href="/sitemap">HTML Sitemap</Link>
          </nav>
        </article>
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData),
        }}
        type="application/ld+json"
      />
    </main>
  );
}
