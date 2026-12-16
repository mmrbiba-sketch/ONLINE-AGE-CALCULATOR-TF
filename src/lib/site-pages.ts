import { blogPosts } from "./blog-posts";
import { calculatorTools } from "./tools";

export type SitePageEntry = {
  title: string;
  href: string;
  description: string;
};

export const informationPageEntries: SitePageEntry[] = [
  {
    title: "About",
    href: "/about",
    description: "Learn about AgeCalc and its calendar-based tools.",
  },
  {
    title: "Contact",
    href: "/contact",
    description: "Contact owner Tahir Faheem for support and questions.",
  },
  {
    title: "Privacy Policy",
    href: "/privacy-policy",
    description: "Read how calculator inputs and ordinary site requests are handled.",
  },
  {
    title: "Terms of Use",
    href: "/terms",
    description: "Review the terms for using AgeCalc.",
  },
  {
    title: "Disclaimer",
    href: "/disclaimer",
    description: "Understand the limits of date calculations and estimates.",
  },
  {
    title: "Write for Us",
    href: "/write-for-us",
    description: "Read contributor guidance for AgeCalc topics.",
  },
  {
    title: "HTML Sitemap",
    href: "/sitemap",
    description: "Browse the site's calculator, blog, and information pages.",
  },
];

export const calculatorPageEntries: SitePageEntry[] = calculatorTools.map(
  ({ name, href }) => ({
    title:
      name === "Chronological"
        ? "Chronological Age Calculator"
        : name === "Age Difference"
          ? "Age Difference Calculator"
          : `${name} Age Calculator`,
    href,
    description: `Open the ${name.toLowerCase()} age calculator.`,
  }),
);

export const blogPageEntries: SitePageEntry[] = [
  {
    title: "AgeCalc Blog",
    href: "/blog",
    description: "Browse practical guides to dates, ages, and age calculations.",
  },
  ...blogPosts.map(({ title, slug, excerpt }) => ({
    title,
    href: `/blog/${slug}`,
    description: excerpt,
  })),
];

export const pageGroups = [
  {
    title: "Main page",
    pages: [
      {
        title: "Online Age Calculator",
        href: "/",
        description:
          "Calculate a calendar age in years, months, and days and browse nine linked tools.",
      },
    ],
  },
  { title: "Calculators", pages: calculatorPageEntries },
  { title: "Blog", pages: blogPageEntries },
  { title: "About and policies", pages: informationPageEntries },
] satisfies { title: string; pages: SitePageEntry[] }[];

export const sitePageEntries = pageGroups.flatMap(({ pages }) => pages);
