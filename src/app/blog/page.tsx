import type { Metadata } from "next";
import { BlogIndexPage } from "@/components/blog-index-page";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Age Calculation Guides & Examples | Online Age Calculator Blog",
  description: "Browse clear age calculation guides with worked examples for birthdays, baby age, school cutoffs, lunar age and calendar date questions. Free to read.",
  path: "/blog",
});

export default function BlogPage() {
  return <BlogIndexPage />;
}
