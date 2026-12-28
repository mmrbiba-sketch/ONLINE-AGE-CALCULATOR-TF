import type { Metadata } from "next";

const origin = "https://onlineagecalculator.online";

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  title = title.replace(/ \| Online Age Calculator$/, " | Online Age Calculator");
  const url = `${origin}${path}`;
  const image = type === "article" ? `${url}/opengraph-image` : `${path === "/" ? "" : path}/opengraph-image`;

  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      type,
      url,
      siteName: "Online Age Calculator",
      images: [{ url: image.startsWith("/") ? image : `/${image}`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.startsWith("/") ? `${origin}${image}` : `${origin}/${image}`],
    },
  };
}
