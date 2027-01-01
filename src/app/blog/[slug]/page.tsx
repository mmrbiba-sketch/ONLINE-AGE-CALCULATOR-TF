import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticlePage } from "@/components/blog-article-page";
import { blogPosts } from "@/lib/blog-posts";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return { title: "Blog post not found" };
  }

  const description =
    post.excerpt.length >= 140
      ? post.excerpt
      : post.excerpt.length >= 120
        ? `${post.excerpt} Worked example included.`
        : post.excerpt.length >= 100
          ? `${post.excerpt} Worked example and calculator included.`
          : `${post.excerpt} Learn the method, worked example and calculator clearly.`;

  const fullTitle = `${post.title} | Online Age Calculator`;
  const title = fullTitle.length <= 60 ? fullTitle : post.title;

  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      type: "article",
      url: `https://onlineagecalculator.online/blog/${post.slug}`,
      siteName: "Online Age Calculator",
      images: [{ url: `/blog/${post.slug}/opengraph-image`, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`https://onlineagecalculator.online/blog/${post.slug}/opengraph-image`],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return <BlogArticlePage post={post} />;
}
