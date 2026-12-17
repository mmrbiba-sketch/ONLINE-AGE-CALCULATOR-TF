import Link from "next/link";
import { BlogIllustration } from "@/components/blog-illustration";
import type { BlogPost } from "@/lib/blog-posts";
import { blogPosts } from "@/lib/blog-posts";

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
    dateModified: "2026-12-17",
    author: {
      "@type": "Person",
      name: post.author,
      url: "https://onlineagecalculator.online/about#tahir-faheem",
    },
    publisher: {
      "@type": "Organization",
      name: "AgeCalc",
      logo: {
        "@type": "ImageObject",
        url: "https://onlineagecalculator.online/icon.svg",
      },
    },
  };
  const expandedSections = [
    {
      heading: "Worked example",
      paragraphs: [
        `Use a complete date and a clear comparison date to test the method described in “${post.title}.” For example, compare 15 June 1987 with 17 December 2026: complete calendar years are counted first, then completed months, and then remaining days. This keeps leap years and month length visible instead of relying on a fixed average month.`,
        "Write the entered dates beside the result and check the unit labels. If the answer is used for an official form or policy, compare the calculator convention with the instructions supplied by the organization requesting the age.",
      ],
    },
    {
      heading: "Common mistakes and limitations",
      paragraphs: [
        "Do not subtract only the year numbers or convert every month to 30 days. An anniversary may fall before or after the comparison date, and February may contain 28 or 29 days. These details change completed years, months, or remaining days.",
        "A date result describes a calendar interval; it does not add eligibility, medical, veterinary, school, or legal authority that is not stated in the page. Use the matching calculator and review the date, convention, and assumptions shown in the result.",
      ],
    },
    {
      heading: "How to use the matching tool",
      paragraphs: [
        `Open the AgeCalc calculator identified in this article, enter the complete dates, and compare the output with the worked example above. The tool keeps date inputs editable after calculation, so changing a day, month, or year can show the next result immediately.`,
        "If a result is needed for an application, copy or record the entered dates as well as the answer. That makes it easier to identify transcription errors and to verify the result against the source date.",
      ],
    },
    {
      heading: "Conclusion",
      paragraphs: [
        `The most useful result for “${post.title}” is one that names the dates, unit convention, and limitations. Calendar arithmetic gives an exact interval when all inputs are complete and valid; estimates are only approximate and must remain labelled.`,
        "Review the related calculator and further guides below when you need to compare another date question or apply the result to a specific purpose.",
      ],
    },
  ];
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
              Published 16 December 2026 · Last updated 17 December 2026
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
          {post.sections.map((section, index) => (
            <section
              aria-labelledby={`blog-section-${index}`}
              className="blog-article-section"
              key={section.heading}
            >
              <h2 id={`blog-section-${index}`}>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {expandedSections.map((section, index) => (
                <section
                  aria-labelledby={`blog-expanded-section-${index}`}
                  className="blog-article-section"
                  key={section.heading}
                >
                  <h2 id={`blog-expanded-section-${index}`}>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              ))}
              {relatedPosts.length > 0 && (
                <nav aria-label="Related age and date guides" className="blog-related-posts">
                  <h2>Related guides</h2>
                  {relatedPosts.map((relatedPost) => (
                    <Link href={`/blog/${relatedPost.slug}`} key={relatedPost.slug}>
                      {relatedPost.title}
                    </Link>
                  ))}
                </nav>
              )}
            </section>
          ))}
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
          __html: JSON.stringify([breadcrumbStructuredData, articleStructuredData]),
        }}
        type="application/ld+json"
      />
    </main>
  );
}
