import { ImageResponse } from "next/og";
import { blogPosts } from "@/lib/blog-posts";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  const title = post?.title ?? "Age Calculation Guide";
  return new ImageResponse(
    <div style={{ width:"100%", height:"100%", display:"flex", flexDirection:"column", justifyContent:"center", background:"linear-gradient(135deg,#fff7f0,#f4efff)", padding:80, color:"#33235f" }}>
      <div style={{ fontSize:28, color:"#d82c93", fontWeight:700 }}>Online Age Calculator</div>
      <div style={{ fontSize:64, lineHeight:1.1, fontWeight:800, maxWidth:1040 }}>{title}</div>
    </div>,
    { ...size },
  );
}
