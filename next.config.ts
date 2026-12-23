import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/blog/age-calculation-for-february-29-birthdays",
        destination: "/blog/leap-year-birthday-age-calculation",
        permanent: true,
      },
      {
        source: "/blog/korean-age-vs-international-age",
        destination: "/blog/korean-age-system-explained",
        permanent: true,
      },
    ];
  },
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
