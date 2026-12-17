import { sitePageEntries } from "@/lib/site-pages";

export function GET() {
  const pageLines = sitePageEntries.map(
    ({ title, href, description }) =>
      `- [${title}](https://onlineagecalculator.online${href}): ${description}`,
  );
  const body = [
    "# AgeCalc",
    "",
    "> Online age calculators and guides for exact calendar age, birthdays, and clearly labelled age estimates.",
    "",
    "## Conventions",
    "",
    "- Calendar age uses date-only arithmetic and a disclosed February 28 anniversary for February 29 birthdays in non-leap years.",
    "- Estimates are labelled and should not be treated as professional advice.",
    "- The fitness-age article is informational; AgeCalc has no fitness-age calculator or formula.",
    "- Author: [Tahir Faheem](https://onlineagecalculator.online/about#tahir-faheem)",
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
