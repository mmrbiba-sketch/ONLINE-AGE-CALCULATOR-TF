import Link from "next/link";
import { BlogIllustration } from "@/components/blog-illustration";
import type { BlogPost } from "@/lib/blog-posts";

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
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "AgeCalc",
    },
  };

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
            <p className="blog-byline">Written by {post.author}</p>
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
