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
    description: "Learn about the Online Age Calculator and its calendar-based tools.",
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
    description: "Review the terms for using the Online Age Calculator.",
  },
  {
    title: "Disclaimer",
    href: "/disclaimer",
    description: "Understand the limits of date calculations and estimates.",
  },
  {
    title: "Write for Us",
    href: "/write-for-us",
    description: "Read contributor guidance for Online Age Calculator topics.",
  },
  {
    title: "HTML Sitemap",
    href: "/sitemap",
    description: "Browse the site's calculator, blog, and information pages.",
  },
];

const calculatorDescriptions: Record<string, string> = {"Baby": "Calculate a baby age in weeks, months, and days from the birth date, with corrected age explained.", "School": "Check a child school age against a cutoff date using exact calendar dates.", "Lunar": "Estimate lunar age and lunar birthday cycles from a birth date, clearly labelled as an estimate.", "Pet": "Estimate a dog or cat age in human years with the method and limits explained.", "Tree": "Estimate tree age from trunk circumference and growth factor, clearly labelled as an estimate.", "Korean": "Compare Korean counting age with international legal age from a birth date.", "Tire": "Read a tire DOT date code to find the manufacture week, year, and tire age.", "Chronological": "Calculate chronological age in completed years, months, and days from a birth date.", "Age Difference": "Calculate the exact age difference between two birth dates in years, months, and days."};
export const calculatorPageEntries: SitePageEntry[] = calculatorTools.map(
  ({ name, href }) => ({
    title:
      name === "Chronological"
        ? "Chronological Age Calculator"
        : name === "Age Difference"
          ? "Age Difference Calculator"
          : `${name} Age Calculator`,
    href,
    description: calculatorDescriptions[name] ?? `Open the ${name.toLowerCase()} age calculator.`,
  }),
);

export const blogPageEntries: SitePageEntry[] = [
  {
    title: "Online Age Calculator Blog",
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
