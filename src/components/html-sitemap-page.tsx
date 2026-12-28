import Link from "next/link";
import { pageGroups } from "@/lib/site-pages";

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
      name: "HTML Sitemap",
      item: "https://onlineagecalculator.online/sitemap",
    },
  ],
};

export function HtmlSitemapPage() {
  return (
    <main>
      <section
        aria-labelledby="sitemap-title"
        className="hero-section simple-page-hero"
      >
        <div aria-hidden="true" className="hero-pattern" />
        <div className="hero-inner simple-page-inner">
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">HTML Sitemap</li>
            </ol>
          </nav>
          <div className="hero-copy simple-page-hero-copy">
            <p className="eyebrow">
              <span aria-hidden="true">✦</span> Find your way around
            </p>
            <h1 id="sitemap-title">HTML Sitemap</h1>
            <p className="hero-subtitle">
              Browse every calculator, guide, and information page on Online Age Calculator.
            </p>
          </div>
        </div>
      </section>

      <div className="content-section tinted-section site-page-content">
        <div className="html-sitemap-content">
          <div className="sitemap-resource-links">
            <a href="/sitemap.xml">XML Sitemap</a>
            <a href="/llms.txt">LLM Site Guide</a>
          </div>
          {pageGroups.map((group, index) => {
            const headingId = `sitemap-group-${index}`;
            return (
              <section aria-labelledby={headingId} key={group.title}>
                <h2 id={headingId}>{group.title}</h2>
                <ul>
                  {group.pages.map((page) => (
                    <li key={page.href}>
                      <Link href={page.href}>{page.title}</Link>
                      <p>{page.description}</p>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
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
