import Link from "next/link";
import { BlogIllustration } from "@/components/blog-illustration";
import type { BlogPost } from "@/lib/blog-posts";
import { blogPosts } from "@/lib/blog-posts";
import { blogExpansions } from "@/lib/blog-expansions";
import { blogFaqs } from "@/lib/blog-faqs";

type BlogArticlePageProps = {
  post: BlogPost;
};

export function BlogArticlePage({ post }: BlogArticlePageProps) {
  const postUrl = `https://onlineagecalculator.online/blog/${post.slug}`;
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
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: postUrl,
      },
    ],
  };
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    mainEntityOfPage: postUrl,
    image: `https://onlineagecalculator.online/blog/${post.slug}/opengraph-image`,
    datePublished: "2026-12-16",
    dateModified: "2026-12-23",
    author: {
      "@type": "Person",
      name: post.author,
      url: "https://onlineagecalculator.online/about#tahir-faheem",
    },
    publisher: {
      "@type": "Organization",
      name: "Online Age Calculator",
      alternateName: "AgeCalc",
      logo: {
        "@type": "ImageObject",
        url: "https://onlineagecalculator.online/icon.svg",
      },
    },
  };
  const expansion = blogExpansions[post.slug];
  const faqs = blogFaqs[`/blog/${post.slug}`] ?? [];
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  const currentIndex = blogPosts.findIndex((item) => item.slug === post.slug);
  const relatedPosts = blogPosts
    .filter((item, index) => item.slug !== post.slug && Math.abs(index - currentIndex) <= 6)
    .slice(0, 2);

  return (
    <main>
      <section aria-labelledby="post-title" className="hero-section simple-page-hero blog-article-hero">
        <div aria-hidden="true" className="hero-pattern" />
        <div className="hero-inner simple-page-inner">
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
              <li aria-current="page">{post.title}</li>
            </ol>
          </nav>
          <div className="hero-copy simple-page-hero-copy blog-article-heading">
            <p className="eyebrow">
              <span aria-hidden="true">✦</span> {post.keyword}
            </p>
            <h1 id="post-title">{post.title}</h1>
            <p className="hero-subtitle">{post.excerpt}</p>
            <p className="blog-byline">
              Written by <Link href="/about#tahir-faheem">{post.author}</Link>
            </p>
            <p className="blog-dates">
              Published 16 December 2026 · Last updated 23 December 2026
            </p>
          </div>
        </div>
      </section>

      <article className="content-section tinted-section blog-article-content">
        <div className="blog-article-body">
          <BlogIllustration
            icon={post.icon}
            theme={post.theme}
            title={post.title}
          />
          {expansion && (
            <p className="direct-answer">
              <strong>Quick answer:</strong> {expansion.answerBox}
            </p>
          )}
          <p>
            Calculate an exact age with the main{" "}
            <Link href="/">Online Age Calculator</Link> on the homepage.
          </p>
          {post.sections.map((section, index) => (
            <section aria-labelledby={`blog-section-${index}`} className="blog-article-section" key={section.heading}>
              <h2 id={`blog-section-${index}`}>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          {expansion && (
            <div className="blog-table-wrap">
              <table className="blog-table">
                <caption>{expansion.table.caption}</caption>
                <thead><tr>{expansion.table.headers.map((header) => (<th key={header} scope="col">{header}</th>))}</tr></thead>
                <tbody>
                  {expansion.table.rows.map((row) => (
                    <tr key={row.join("-")}>{row.map((cell) => (<td key={cell}>{cell}</td>))}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {expansion?.sections.map((section, index) => (
            <section aria-labelledby={`blog-expanded-section-${index}`} className="blog-article-section" key={section.heading}>
              <h2 id={`blog-expanded-section-${index}`}>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          {faqs.length > 0 && (
            <section aria-labelledby="blog-faq-heading" className="blog-article-section">
              <h2 id="blog-faq-heading">Frequently asked questions</h2>
              {faqs.map((faq) => (
                <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>
              ))}
            </section>
          )}
          {relatedPosts.length > 0 && (
            <nav aria-label="Related age and date guides" className="blog-related-posts">
              <h2>Related guides</h2>
              {relatedPosts.map((relatedPost) => (
                <Link href={`/blog/${relatedPost.slug}`} key={relatedPost.slug}>{relatedPost.title}</Link>
              ))}
            </nav>
          )}
          <nav aria-label="Related calculators" className="blog-related-calculators">
            <h2>Related calculators</h2>
            {post.relatedCalculators.map((calculator) => (
              <Link href={calculator.href} key={calculator.href}>
                {calculator.label}
              </Link>
            ))}
          </nav>
          <p className="blog-back-link">
            <Link href="/blog">← Back to all age and date guides</Link>
          </p>
        </div>
      </article>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbStructuredData, articleStructuredData, faqStructuredData]),
        }}
        type="application/ld+json"
      />
    </main>
  );
}
