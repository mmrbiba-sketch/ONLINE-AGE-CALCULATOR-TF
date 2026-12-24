import Link from "next/link";
import { BlogIllustration } from "@/components/blog-illustration";
import { blogPosts } from "@/lib/blog-posts";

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
      name: "Blog",
      item: "https://onlineagecalculator.online/blog",
    },
  ],
};

export function BlogIndexPage() {
  return (
    <main>
      <section aria-labelledby="blog-title" className="hero-section simple-page-hero">
        <div aria-hidden="true" className="hero-pattern" />
        <div className="hero-inner simple-page-inner">
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">Blog</li>
            </ol>
          </nav>
          <div className="hero-copy simple-page-hero-copy">
            <p className="eyebrow">
              <span aria-hidden="true">✦</span> Practical age and date guides
            </p>
            <h1 id="blog-title">
              Age Calculation <span className="gradient-text">Guides</span>
            </h1>
            <p className="hero-subtitle">
              Clear explanations of calendar age, date conventions, and the
              limits of common age estimates.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Age calculation articles" className="content-section tinted-section blog-index-section">
        <div className="blog-post-grid">
          {blogPosts.map((post) => (
            <article className="blog-post-card" key={post.slug}>
              <Link
                aria-label={`Read ${post.title}`}
                className="blog-post-image-link"
                href={`/blog/${post.slug}`}
              >
                <BlogIllustration
                  icon={post.icon}
                  theme={post.theme}
                  title={post.title}
                />
              </Link>
              <div className="blog-post-card-content">
                <p className="blog-post-author">
                  By <Link href="/about#tahir-faheem">{post.author}</Link>
                </p>
                <p className="blog-post-dates">
                  Published 16 December 2026 · Updated 23 December 2026
                </p>
                <h2>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.excerpt}</p>
                <Link className="blog-read-more" href={`/blog/${post.slug}`}>
                  Read {post.title} <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
        <nav aria-label="Related calculators" className="related-calculators">
          <Link href="/">Online Age Calculator</Link>
          <Link href="/chronological-age-calculator">
            Chronological Age Calculator
          </Link>
          <Link href="/lunar-age-calculator">Lunar Age Calculator</Link>
        </nav>
      </section>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbStructuredData, {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Age Calculation Guides",
            url: "https://onlineagecalculator.online/blog",
            isPartOf: { "@type": "WebSite", name: "Online Age Calculator", alternateName: "AgeCalc", url: "https://onlineagecalculator.online/" },
            mainEntity: { "@type": "ItemList", itemListElement: blogPosts.map((post, index) => ({ "@type": "ListItem", position: index + 1, name: post.title, url: `https://onlineagecalculator.online/blog/${post.slug}` })) },
          }]),
        }}
        type="application/ld+json"
      />
    </main>
  );
}
