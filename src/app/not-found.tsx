import Link from "next/link";

export default function NotFound() {
  return (
    <main className="content-section tinted-section not-found-page">
      <div className="content-copy">
        <p className="eyebrow">404 — Page not found</p>
        <h1>That age-calculator page could not be found</h1>
        <p>
          The address may be incorrect or the page may have moved. Choose a
          calculator or guide below to continue.
        </p>
        <nav aria-label="Popular Online Age Calculator pages" className="related-calculators">
          <Link href="/">Online Age Calculator</Link>
          <Link href="/baby-age-calculator">Baby Age Calculator</Link>
          <Link href="/school-age-calculator">School Age Calculator</Link>
          <Link href="/lunar-age-calculator">Lunar Age Calculator</Link>
          <Link href="/pet-age-calculator">Pet Age Calculator</Link>
          <Link href="/tree-age-calculator">Tree Age Calculator</Link>
          <Link href="/korean-age-calculator">Korean Age Calculator</Link>
          <Link href="/tire-age-calculator">Tire Age Calculator</Link>
          <Link href="/chronological-age-calculator">Chronological Age Calculator</Link>
          <Link href="/age-difference-calculator">Age Difference Calculator</Link>
          <Link href="/blog">Age Calculation Guides</Link>
        </nav>
      </div>
    </main>
  );
}
