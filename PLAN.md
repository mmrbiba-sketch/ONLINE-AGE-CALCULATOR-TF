# OnlineAgeCalculator.online — Project Plan

## Project overview

- **Site:** onlineagecalculator.online
- **Primary keyword:** online age calculator
- **Stack:** Next.js, React, and Node.js
- **Owner:** Tahir Faheem
- **Support:** [supportwebmaster899@gmail.com](mailto:supportwebmaster899@gmail.com)
- **WhatsApp:** https://api.whatsapp.com/send?phone=923014077533

## Page inventory and target keywords

Each calculator page will have its own calculator in the hero, page-specific explanatory content, and links to related tools. The homepage is the primary landing page and tool directory.

| URL | Page / primary target keyword |
|---|---|
| `/` | Online Age Calculator — **online age calculator** |
| `/baby-age-calculator` | Baby Age Calculator — **baby age calculator** |
| `/school-age-calculator` | School Age Calculator — **school age calculator** |
| `/lunar-age-calculator` | Lunar Age Calculator — **lunar age calculator** |
| `/pet-age-calculator` | Pet Age Calculator — **pet age calculator** |
| `/tree-age-calculator` | Tree Age Calculator — **tree age calculator** |
| `/korean-age-calculator` | Korean Age Calculator — **Korean age calculator** |
| `/tire-age-calculator` | Tire Age Calculator — **tire age calculator** |
| `/age-difference-calculator` | Age Difference Calculator — **age difference calculator** |
| `/chronological-age-calculator` | Chronological Age Calculator — **chronological age calculator** |
| `/blog` | Blog index — **age calculator guides** |
| `/blog/how-to-calculate-your-age` | How to Calculate Your Age — **how to calculate your age** |
| `/blog/how-old-am-i-in-days` | How Old Am I in Days? — **age in days calculator** |
| `/blog/how-old-am-i-in-weeks` | How Old Am I in Weeks? — **age in weeks** |
| `/blog/how-old-am-i-in-months` | How Old Am I in Months? — **age in months** |
| `/blog/lunar-age-explained` | Lunar Age Explained: Calendar Cycles and Estimates — **lunar age meaning** |
| `/blog/age-difference-between-two-people` | How to Calculate the Age Difference Between Two People — **age difference between two people** |
| `/blog/leap-year-birthday-age-calculation` | How Leap-Day Birthdays Affect Age Calculation — **leap year birthday age calculation** |
| `/blog/age-calculation-for-february-29-birthdays` | Age Calculation for February 29 Birthdays — **February 29 birthday age** |
| `/blog/chronological-age-explained` | Chronological Age Explained — **chronological age meaning** |
| `/blog/baby-age-in-weeks-and-months` | Tracking a Baby's Age in Weeks and Months — **baby age in weeks and months** |
| `/blog/when-do-children-start-school` | How to Check a Child's School Starting Age — **school starting age calculator** |
| `/blog/korean-age-system-explained` | The Korean Age System Explained — **Korean age system** |
| `/blog/korean-age-vs-international-age` | Korean Age vs. International Age — **Korean age vs international age** |
| `/blog/how-to-calculate-dog-age` | How to Calculate a Dog's Age — **dog age calculator** |
| `/blog/how-to-calculate-cat-age` | How to Calculate a Cat's Age — **cat age calculator** |
| `/blog/how-to-estimate-tree-age` | How to Estimate a Tree's Age — **tree age calculator** |
| `/blog/how-to-read-tire-age-code` | How to Read a Tire's Age Code — **tire age calculator** |
| `/blog/what-is-fitness-age` | What Is Fitness Age? — **fitness age calculator** |
| `/blog/age-calculation-formulas-explained` | Age Calculation Formulas Explained — **age calculation formula** |
| `/blog/age-calculator-vs-date-calculator` | Age Calculator vs. Date Calculator — **age calculator vs date calculator** |
| `/about` | About — **about Online Age Calculator** |
| `/contact` | Contact — **contact Online Age Calculator** |
| `/privacy-policy` | Privacy Policy — **Online Age Calculator privacy policy** |
| `/terms` | Terms of Use — **Online Age Calculator terms** |
| `/disclaimer` | Disclaimer — **Online Age Calculator disclaimer** |
| `/write-for-us` | Write for Us — **write for us age and calculator topics** |
| `/sitemap` | HTML Sitemap — **Online Age Calculator sitemap** |
| `/sitemap.xml` | XML sitemap — **site URLs for search engines** |
| `/llms.txt` | LLM site guide — **site and content index for language models** |

The blog inventory contains 20 posts, in addition to the `/blog` index. Keep all post slugs and keyword targets unique and link each post to relevant calculator pages.

## Homepage structure and tool directory

The homepage will centre the online age calculator device/interface. It will show **exactly nine linked calculator boxes**, in this order:

1. Baby — `/baby-age-calculator`
2. School — `/school-age-calculator`
3. Lunar — `/lunar-age-calculator`
4. Pet — `/pet-age-calculator`
5. Tree — `/tree-age-calculator`
6. Korean — `/korean-age-calculator`
7. Tire — `/tire-age-calculator`
8. Chronological — `/chronological-age-calculator`
9. Age Difference — `/age-difference-calculator`

The homepage has exactly nine boxes: Baby, School, Lunar, Pet, Tree, Korean, Tire, Chronological, and Age Difference. The Fitness Age Calculator route is not part of this site; the fitness-age blog article is informational and must not invent a calculator or formula.

## Calculator accuracy cases

These are required acceptance cases for the calculator implementation. Preserve the expected formats and outputs exactly:

| Case | Start / birth date | End / comparison date | Expected result |
|---|---|---|---|
| Standard age and total days | 1990-06-15 | 2026-12-15 | **36 years 6 months 0 days** (**13,332 days**) |
| Leap-day birth | 2000-02-29 | 2026-02-28 | **26 years 0 months 0 days** |
| Month-end boundary | 2025-01-31 | 2025-03-01 | **0 years 1 month 1 day** |
| Age difference | 1985-03-10 vs. 1990-06-15 | — | **5 years 3 months 5 days** |

Do not treat these as verified until automated tests pass against the implemented date logic.

## Navigation, discovery, and SEO requirements

- Provide site-wide internal links among the homepage, calculators, relevant blog posts, and informational pages; do not leave orphan pages.
- Add breadcrumbs and appropriate breadcrumb structured data to applicable pages.
- Add FAQ structured data only where the corresponding FAQs are visible on the page. FAQs belong only in the footer.
- `/sitemap` is the human-readable HTML sitemap and must link to `/sitemap.xml` and `/llms.txt`.
- Include the XML sitemap and `llms.txt` in the overall site plan and link them from the HTML sitemap.

## Delivery batches

1. **Batch 1 — Planning documents:** `PLAN.md`, `README.md`, `CHANGELOG.md`, and `AGENTS.md`. No site code.
2. **Batch 2 onward — Site implementation:** implement the planned pages and shared components in small, coherent batches, checking the rules in `AGENTS.md` and the accuracy cases above.

At the end of each batch, stop and provide a concise summary. Never push partial work.
