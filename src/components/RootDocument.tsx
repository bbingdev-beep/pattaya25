import type { Metadata } from "next";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { OG_IMAGE } from "@/lib/seo";
import "@/app/globals.css";

const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";

export const siteMetadata: Metadata = {
  title: "pattaya25 — Pattaya Local Magazine & VIP Booking Guide",
  description:
    "Pattaya's 5-language local magazine and concierge booking platform. Find restaurants, seafood, cafes, pool villas and Koh Larn stays.",
  openGraph: { siteName: "pattaya25", type: "website", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image" },
  ...(allowIndexing
    ? {}
    : {
        robots: {
          index: false,
          follow: false,
          nocache: true,
        },
      }),
};

export function RootDocument({
  lang,
  children,
}: {
  lang: string;
  children: React.ReactNode;
}) {
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Noto+Sans+KR:wght@400;500;700&family=Noto+Sans+Thai:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {adsenseClient && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="antialiased selection:bg-[#d94e34]/15 selection:text-[#18181b]">
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
