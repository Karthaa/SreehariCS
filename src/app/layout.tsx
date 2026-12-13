import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Noto_Sans_Malayalam } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";
import Reveal, { revealBootScript } from "@/components/Reveal";
import { business, siteUrl } from "@/content/business";
import { siteGraph } from "@/lib/seo";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display-face", display: "swap" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans-face", display: "swap" });
const ml = Noto_Sans_Malayalam({ subsets: ["malayalam"], weight: ["400", "500"], variable: "--font-ml-face", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pure Vegetarian Sadya Catering in Ernakulam | Sreehari",
    template: `%s | Sreehari Catering`,
  },
  description: `${business.positioning} for weddings, engagements, housewarmings, Onam and family occasions in ${business.market}. ${business.tagline}`,
  applicationName: business.name,
  formatDetection: { telephone: false },
  // Google Search Console ownership (URL-prefix property for the workers.dev address). Keep it.
  verification: { google: "j6DhCH00ugm_oyU_b-Posqcl-mjc40UMcvq524hYWp4" },
};

export const viewport: Viewport = {
  themeColor: "#083d27",
  width: "device-width",
  initialScale: 1,
};

const cfToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable} ${ml.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBootScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <JsonLd data={siteGraph()} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <Reveal />
        <Analytics />
        {cfToken && (
          <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token: cfToken })} />
        )}
      </body>
    </html>
  );
}
