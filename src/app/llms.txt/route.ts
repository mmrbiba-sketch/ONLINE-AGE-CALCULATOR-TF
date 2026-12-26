import { sitePageEntries } from "@/lib/site-pages";

export function GET() {
  const pageLines = sitePageEntries.map(
    ({ title, href, description }) =>
      `- [${title}](https://onlineagecalculator.online${href}): ${description}`,
  );
  const body = [
    "# Online Age Calculator",
    "",
    "> Online age calculators and guides for exact calendar age, birthdays, and clearly labelled age estimates.",
    "",
    "## Conventions",
    "",
    "- Calendar age uses date-only arithmetic and a disclosed February 28 anniversary for February 29 birthdays in non-leap years.",
    "- Estimates are labelled and should not be treated as professional advice.",
    "- The fitness-age article is informational; The Online Age Calculator has no fitness-age calculator or formula.",
    "- Author: [Tahir Faheem](https://onlineagecalculator.online/about#tahir-faheem)",
    "- Creator and owner: Tahir Faheem",
    "- Contact: supportwebmaster899@gmail.com",
    "- Last reviewed: 26 December 2026",
    "",
    "## Key definitions",
    "",
    "- Chronological age: calendar time from a date of birth to a comparison date, in completed years, months and days.",
    "- Age difference: the non-negative calendar interval between two birth dates; the earlier date is the older person.",
    "- Child age: exact calendar age from a child's birth date; baby age is shown in months/weeks and school age is checked against a cutoff date.",
    "- Corrected age: baby age measured from the due date instead of the birth date, for premature births.",
    "- Korean counting age is cultural only; since 28 June 2023 South Korea's legal age is international age.",
    "- Pet, tree, tire and lunar results are clearly labelled estimates, not professional advice.",
    "",
    "## Pages",
    "",
    ...pageLines,
    "",
    "## Discovery",
    "",
    "- [XML Sitemap](https://onlineagecalculator.online/sitemap.xml)",
    "- [Robots](https://onlineagecalculator.online/robots.txt)",
    "- [HTML Sitemap](https://onlineagecalculator.online/sitemap)",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
