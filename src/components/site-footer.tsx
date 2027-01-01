"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  calculatorFaqs,
  defaultFaqs,
  type FAQItem,
} from "@/lib/calculator-faqs";
import { blogFaqs } from "@/lib/blog-faqs";

const footerFaqs: FAQItem[] = [
  {
    question: "Can I calculate my age on a past or future date?",
    answer:
      "Yes. The homepage calculator has an age-at date that defaults to today. Change it to any past or future date on or after the date of birth to see the age on that date, plus total months, weeks, days, hours, minutes, seconds, next birthday and weekday of birth.",
  },
  {
    question: "What should I do if I enter an incomplete date?",
    answer:
      "Fill in the day, month, and year. The calculator will show a clear prompt instead of presenting an incomplete age as a result.",
  },
  {
    question: "Why can a month-end birthday need a calendar adjustment?",
    answer:
      "Some months do not have a 29th, 30th, or 31st day. The calculator clamps a month addition to the last valid day of that month.",
  },
  {
    question: "Does the homepage estimate age from a fixed number of days per year?",
    answer:
      "No. It calculates completed years, months, and days using calendar dates, and calculates total days separately.",
  },
  {
    question: "Can I use a specialized calculator instead of the homepage tool?",
    answer:
      "Yes. The menu links to baby, school, lunar, pet, tree, Korean, tire, chronological, and age-difference calculators.",
  },
];

export function SiteFooter() {
  const pathname = usePathname() ?? "/";
  const hideRepeatedFaqStack =
    pathname === "/about" ||
    pathname === "/contact" ||
    pathname === "/privacy-policy" ||
    pathname === "/terms" ||
    pathname === "/disclaimer" ||
    pathname === "/write-for-us" ||
    pathname === "/sitemap" ||
    pathname === "/404" ||
    pathname === "/blog" ||
    pathname.startsWith("/blog/");
  const faqItems = hideRepeatedFaqStack
    ? []
    : pathname === "/"
      ? [...defaultFaqs, ...footerFaqs]
      : calculatorFaqs[pathname] ?? blogFaqs[pathname] ?? [];
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <footer className="site-footer">
      <div className="footer-pattern" aria-hidden="true" />
      <div className="footer-inner">
        <Image
          alt=""
          aria-hidden="true"
          className="footer-children-art"
          height={150}
          loading="lazy"
          src="/age-photos/child-20.jpg"
          width={180}
        />
        <div className="footer-brand">
          <Link aria-label="Online Age Calculator home" className="footer-logo" href="/">
            Online Age Calculator
          </Link>
          <p>Simple date tools, designed to make age easier to understand.</p>
          <span className="free-badge footer-free-badge">
            <span aria-hidden="true">✓</span> 100% Free of Cost
          </span>
        </div>

        <nav aria-label="Footer navigation" className="footer-links">
          <Link href="/#faq">FAQ</Link>
          <Link href="/about">About</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/write-for-us">Write for Us</Link>
          <Link href="/sitemap">HTML Sitemap</Link>
        </nav>

        {!hideRepeatedFaqStack && (
          <section aria-labelledby="footer-faq-title" className="footer-faq" id="faq">
            <h2 id="footer-faq-title">Frequently asked questions</h2>
            {faqItems.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </section>
        )}

        {!hideRepeatedFaqStack && (
          <section aria-labelledby="footer-security-title" className="footer-security">
            <h2 id="footer-security-title">Security</h2>
            <p>
              This age calculation runs in your browser. The date you enter here is
              not submitted to an age-calculation server.
            </p>
          </section>
        )}

        <address className="footer-contact" id="get-in-touch">
          <h2>Get in Touch</h2>
          <strong>Owner: Tahir Faheem</strong>
          <a href="mailto:supportwebmaster899@gmail.com">
            supportwebmaster899@gmail.com
          </a>
          <a
            href="https://api.whatsapp.com/send?phone=923014077533"
            rel="noreferrer"
            target="_blank"
          >
            WhatsApp: +923014077533
          </a>
        </address>

        <div className="footer-bottom">
          <span>Made with ❤️ by Web Master Team</span>
          <span>© 2026 Online Age Calculator</span>
        </div>
      </div>
      {faqItems.length > 0 && (
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
          type="application/ld+json"
        />
      )}
    </footer>
  );
}
