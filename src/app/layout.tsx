import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://onlineagecalculator.online"),
  applicationName: "Online Age Calculator",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png" }],
  },
  title: "Online Age Calculator – Years, Months & Days | AgeCalc",
  description:
    "Calculate your exact age in years, months and days with a free, instant calendar age calculator. Enter a birth date for a clear and accurate result.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Online Age Calculator – Years, Months & Days | AgeCalc",
    description:
      "Calculate exact age in years, months and days, instantly and privately, with a clear online age calculator.",
    type: "website",
    url: "https://onlineagecalculator.online/",
    siteName: "Online Age Calculator",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Online Age Calculator (AgeCalc)" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Age Calculator – Years, Months & Days | AgeCalc",
    description:
      "Calculate exact age in years, months and days, instantly and privately, with a clear online age calculator.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
