import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { blogPosts } from "./blog-posts";
import { blogFaqs } from "./blog-faqs";
import { calculatorTools } from "./tools";
import { sitePageEntries } from "./site-pages";

const expectedBlogSlugs = [
  "how-to-calculate-your-age",
  "how-old-am-i-in-days",
  "how-old-am-i-in-weeks",
  "how-old-am-i-in-months",
  "lunar-age-explained",
  "age-difference-between-two-people",
  "leap-year-birthday-age-calculation",
  "age-calculation-for-february-29-birthdays",
  "chronological-age-explained",
  "baby-age-in-weeks-and-months",
  "when-do-children-start-school",
  "korean-age-system-explained",
  "korean-age-vs-international-age",
  "how-to-calculate-dog-age",
  "how-to-calculate-cat-age",
  "how-to-estimate-tree-age",
  "how-to-read-tire-age-code",
  "what-is-fitness-age",
  "age-calculation-formulas-explained",
  "age-calculator-vs-date-calculator",
];

function routeSourcePath(href: string) {
  if (href === "/") {
    return join(process.cwd(), "src", "app", "page.tsx");
  }

  if (href.startsWith("/blog/")) {
    return join(process.cwd(), "src", "app", "blog", "[slug]", "page.tsx");
  }

  return join(process.cwd(), "src", "app", href.slice(1), "page.tsx");
}

describe("blog content and site routes", () => {
  it("contains the twenty planned, uniquely routed blog articles", () => {
    expect(blogPosts).toHaveLength(20);
    expect(blogPosts.map(({ slug }) => slug)).toEqual(expectedBlogSlugs);
    expect(new Set(blogPosts.map(({ slug }) => slug)).size).toBe(20);
    expect(Object.keys(blogFaqs).sort()).toEqual(
      blogPosts.map(({ slug }) => `/blog/${slug}`).sort(),
    );

    for (const post of blogPosts) {
      expect(post.author).toBe("Tahir Faheem");
      expect(post.sections.length).toBeGreaterThan(0);
      expect(post.sections.every((section) => section.paragraphs.length > 0))
        .toBe(true);
      expect(
        post.relatedCalculators.every(({ href }) =>
          href === "/" || calculatorTools.some((tool) => tool.href === href),
        ),
      ).toBe(true);
    }
  });

  it("only lists sitemap pages with a corresponding App Router route", () => {
    expect(sitePageEntries).toHaveLength(38);
    expect(new Set(sitePageEntries.map(({ href }) => href)).size).toBe(
      sitePageEntries.length,
    );
    expect(sitePageEntries.every(({ href }) => existsSync(routeSourcePath(href))))
      .toBe(true);
    expect(
      existsSync(join(process.cwd(), "src", "app", "sitemap.ts")) &&
        existsSync(join(process.cwd(), "src", "app", "robots.ts")) &&
        existsSync(join(process.cwd(), "src", "app", "llms.txt", "route.ts")),
    ).toBe(true);
  });
});
