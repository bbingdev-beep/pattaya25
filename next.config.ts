import type { NextConfig } from "next";

const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";

const nextConfig: NextConfig = {
  images: {
    // Two widths, one format and a long cache keep the ~1,900 photos under the
    // Vercel Hobby quota of 5,000 image transformations a month.
    deviceSizes: [750, 1200],
    imageSizes: [],
    formats: ["image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 31,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "gqdygmcevybtlekptpcx.supabase.co",
      },
      {
        protocol: "https",
        hostname: "pattaya25.com",
        pathname: "/media/**",
      },
    ],
  },
  // "/" has no page of its own; send it to the default language.
  async redirects() {
    return [{ source: "/", destination: "/ko", permanent: false }];
  },
  async headers() {
    if (allowIndexing) return [];
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
