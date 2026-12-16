"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { calculatorFaqs, defaultFaqs } from "@/lib/calculator-faqs";
import { blogFaqs } from "@/lib/blog-faqs";

export function SiteFooter() {
  const pathname = usePathname() ?? "/";
  const faqItems = calculatorFaqs[pathname] ?? blogFaqs[pathname] ?? defaultFaqs;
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
        <div className="footer-brand">
          <Link className="footer-logo" href="/">
            AgeCalc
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

        <section aria-labelledby="footer-faq-title" className="footer-faq" id="faq">
          <h2 id="footer-faq-title">Frequently asked questions</h2>
          {faqItems.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>

        <section aria-labelledby="footer-security-title" className="footer-security">
          <h2 id="footer-security-title">Security</h2>
          <p>
            This age calculation runs in your browser. The date you enter here is
            not submitted to an age-calculation server.
          </p>
        </section>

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
            WhatsApp support
          </a>
        </address>

        <div className="footer-bottom">
          <span>Made with ❤️ by Web Master Team</span>
          <span>© 2026 AgeCalc</span>
        </div>
      </div>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
        type="application/ld+json"
      />
    </footer>
  );
}
