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
              <span aria-hidden="true">✦</span> AgeCalc information
            </p>
            <h1 id="information-page-title">{content.title}</h1>
            <p className="hero-subtitle">{content.description}</p>
          </div>
        </div>
      </section>

      <div className="content-section tinted-section site-page-content">
        <article className="site-page-article">
          {content.sections.map((section, index) => {
            const headingId = `information-section-${index}`;
            return (
              <section
                aria-labelledby={headingId}
                key={section.heading}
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

          <nav aria-label="Explore AgeCalc" className="site-page-links">
            <h2>Explore AgeCalc</h2>
            <Link href="/">Online Age Calculator</Link>
            <Link href="/blog">AgeCalc Blog</Link>
            <Link href="/sitemap">HTML Sitemap</Link>
          </nav>
        </article>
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
