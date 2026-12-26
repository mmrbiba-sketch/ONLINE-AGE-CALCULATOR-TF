import Link from "next/link";
import { calculatorTools } from "@/lib/tools";

const navigation = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Tools", href: "/#tools" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link aria-label="Online Age Calculator home" className="brand" href="/">
          <span aria-hidden="true" className="brand-mark">
            <svg viewBox="0 0 24 24">
              <rect height="17" rx="3" width="17" x="3.5" y="4.5" />
              <path d="M7.5 2.8v3.4M16.5 2.8v3.4M4 9h16" />
              <circle cx="15.8" cy="15.8" r="4.1" />
              <path d="M15.8 13.5v2.5l1.5 1" />
            </svg>
          </span>
          <span className="brand-word">
            Online Age <span>Calculator</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="main-navigation">
          {navigation.map((item) =>
            item.label === "Tools" ? (
              <details className="tools-menu" key={item.label}>
                <summary>
                  Tools <span aria-hidden="true">⌄</span>
                </summary>
                <div aria-label="Age calculator tools" className="tools-menu-panel">
                  {calculatorTools.map((tool) => (
                    <Link href={tool.href} key={tool.name}>
                      <span aria-hidden="true">{tool.icon}</span>
                      {tool.name === "Age Difference"
                        ? "Age Difference Calculator"
                        : `${tool.name} Age Calculator`}
                    </Link>
                  ))}
                </div>
              </details>
            ) : (
              <Link href={item.href} key={item.label}>
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <Link className="header-cta" href="/#tools">
          Try the Calculator <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
