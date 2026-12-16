# Changelog

## Correction and blog batch

- Replaced the nonexistent Fitness homepage tool with Chronological, preserving exactly nine boxes and linking each to an implemented calculator route.
- Added the blog index and 20 static, authored posts with topic-specific featured SVG illustrations, Tahir Faheem bylines, breadcrumbs, related calculator links, and matching footer FAQs/schema. Added lunar-age coverage; the fitness-age post is informational and includes no invented formula or calculator.
- Added About, Contact, Privacy Policy, Terms, Disclaimer, Write for Us, and an HTML sitemap with links to the XML sitemap and `llms.txt`.
- Generated `/sitemap.xml`, `/robots.txt`, and `/llms.txt` from the published route inventory; updated `PLAN.md`, `AGENTS.md`, and `README.md` to reflect the corrected tool list and current pages.
- Added tests for the exact nine homepage tools, implemented route targets, 20 unique blog slugs, article FAQ coverage, internal calculator links, and sitemap route completeness.
- Verified `npm run lint`, `npm run test` (28 passed), and `npm run build`; build statically generated the 20 blog posts and all trust/discovery routes.

## Design batch — premium AgeCalc visual refresh

- Redesigned the shared header with a patterned glass surface, colorful AgeCalc mark, existing navigation, and a prominent pink calculator CTA.
- Restyled the homepage and all calculator-page heroes with patterned pastel gradients, gradient calculator headings, decorative accents, a glass calculator, colorful result cards, and hover emphasis for the Baby tool.
- Added a lightweight, reduced-motion-aware carousel with 20 distinct locally hosted baby and children photos from Unsplash's free license, age captions, and a seamless rotating loop.
- Updated the favicon to match the AgeCalc identity, added the free badge to the dark patterned footer, and carried the color and pattern system through content sections.
- Preserved calculator logic and existing page copy.
- Verified `npm run lint`, `npm run test` (25 passed), and `npm run build`; browser checks confirmed the nine homepage tools, desktop/mobile layout, the result view, calculator-page hero styling, and loaded carousel images.

## Batch 5 — Pet and tree age estimates

- Added pet and tree age calculator routes using the shared hero, page shell, header, and footer.
- Added the staged dog/cat human-age estimate with dog-size factors, month interpolation, visible input summaries, and veterinary-advice disclaimer.
- Added circumference conversion, measurement guidance at 1.4 metres, user-selected illustrative slow/medium/fast factor bands, and a rounded low-to-high tree-age estimate.
- Added footer FAQs with matching schema, breadcrumbs, related calculator links, and more than 2,000 words of ordered guidance on each page.
- Added tests for the specified five-year dog and cat results, the 100 cm tree example and range, and invalid or zero inputs.
- Verified `npm run test` (25 passed), `npm run lint`, and `npm run build`; browser checks confirmed both pet examples, tree estimate, result summaries, live updates, and zero-input error handling.

## Batch 4 — Korean, lunar, and tire age calculators

- Added Korean, lunar, and tire age calculator routes using the shared page shell, hero calculator frame, and calendar age engine.
- Added the Korean international/traditional comparison with the South Korea legal-age distinction; traditional counting age is explicitly cultural only.
- Added separate exact calendar age, average-based lunar years, and approximate moons results.
- Added DOT week-code parsing, an optional validated manufacture date, and a disclosed Monday week-start estimate without tire safety or replacement verdicts.
- Added page-specific FAQs and matching footer FAQ structured data, breadcrumbs, internal links, and more than 2,000 words of ordered guidance on each page.
- Added unit cases for the requested Korean, lunar, and tire calculations, plus invalid week and manufacture-date validation.
- Verified `npm run test` (21 passed), `npm run lint`, and `npm run build`; browser checks confirmed the three requested results and article word counts above 2,000.

## Batch 3 — Exact calculator pages, part 1

- Added the chronological age, age difference, baby age, and school age routes with page-specific calculators and 2,000+ words of ordered guidance on each.
- Reused the shared glass calculator frame, header, footer, theme, and calendar age engine.
- Added breadcrumb navigation and structured data, plus route-specific footer FAQs and matching FAQ structured data.
- Added live recalculation, input summaries, future-birth-date validation, non-negative age differences, due-date handling, and editable school cutoffs.
- Replaced millisecond-based date differences with integer Gregorian calendar-day arithmetic.
- Added unit coverage for the requested 1,923-day age gap and baby 105-day/15-week result, plus chronological and school cutoff cases.
- Verified `npm run test` (16 passed), `npm run lint`, and `npm run build`.

## Batch 2 — Project foundation and homepage shell

- Initialized the Next.js App Router project with React, TypeScript, and Poppins styling.
- Added the shared AgeCalc navigation and dark patterned footer with FAQ, contact, and policy links.
- Built the responsive homepage hero with a glass-style age calculator and exactly nine linked tool cards.
- Added a standalone result view with editable date inputs, instant recalculation, validation, and total days.
- Added the required ordered homepage guidance sections with more than 2,000 words of calculator content.
- Implemented clamped calendar-month arithmetic and leap-day handling.
- Added four Vitest cases covering the requested age results and future-date validation.
- Verified `npm run test`, `npm run lint`, and `npm run build` successfully.

## Batch 1 — Planning documents

- Added the project plan with the requested calculator, informational, blog, and sitemap URLs and keyword targets.
- Recorded the homepage's nine-box calculator directory and the required date-accuracy cases.
- Added project overview, stack, run guidance, and owner contact details.
- Documented implementation and delivery rules for subsequent batches.
- No site code or pages were created.
