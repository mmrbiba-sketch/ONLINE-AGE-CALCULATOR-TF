import type { Metadata } from "next";
import { BlogIndexPage } from "@/components/blog-index-page";

export const metadata: Metadata = {
  title: "Age Calculation Guides",
  description:
    "Browse practical AgeCalc guides to calendar age, birthdays, age systems, and date-based estimates.",
};

export default function BlogPage() {
  return <BlogIndexPage />;
}
