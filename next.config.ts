import type { NextConfig } from "next";

// Google Analytics hosts are allowed only when NEXT_PUBLIC_GA_ID is set at build time.
const ga = process.env.NEXT_PUBLIC_GA_ID ? " https://www.googletagmanager.com" : "";
const gaConnect = process.env.NEXT_PUBLIC_GA_ID ? " https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com" : "";
const gaImg = process.env.NEXT_PUBLIC_GA_ID ? " https://*.google-analytics.com https://www.googletagmanager.com" : "";
// Microsoft Clarity hosts, only when NEXT_PUBLIC_CLARITY_ID is set.
const cl = process.env.NEXT_PUBLIC_CLARITY_ID ? " https://*.clarity.ms" : "";
const clImg = process.env.NEXT_PUBLIC_CLARITY_ID ? " https://*.clarity.ms https://c.bing.com" : "";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com${ga}${cl}`,
      "style-src 'self' 'unsafe-inline'",
      `img-src 'self' data: https://*.googleapis.com https://*.gstatic.com https://*.google.com${gaImg}${clImg}`,
      "font-src 'self'",
      `connect-src 'self' https://cloudflareinsights.com${gaConnect}${cl}`,
      "frame-src https://www.google.com https://maps.google.com",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  // Cloudflare Images (paid) would be needed for on-the-fly optimisation.
  // Images are pre-sized in /public instead.
  images: { unoptimized: true },
  poweredByHeader: false,
  trailingSlash: false,
  // Renamed pages (9 Dec 2026). /sadya is kept: Google Business Profile's Menu button links to it. 301 so search engines move the old URLs' signals across.
  async redirects() {
    return [
      { source: "/occasions/wedding-sadya", destination: "/wedding-catering", statusCode: 301 },
      { source: "/occasions/onam-sadya", destination: "/onam-sadya-catering", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/brand/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;

// Enables Cloudflare bindings during `next dev`.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
