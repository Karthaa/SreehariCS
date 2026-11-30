import type { Metadata } from "next";
import { business, siteUrl } from "@/content/business";

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${siteUrl}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: business.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${business.name}: ${business.positioning}` }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    "@id": `${siteUrl}/#business`,
    name: business.name,
    slogan: business.tagline,
    description: `${business.positioning} in ${business.market}.`,
    url: siteUrl,
    logo: `${siteUrl}/brand/sreehari-logo.png`,
    image: `${siteUrl}/og.png`,
    telephone: business.phone.tel,
    servesCuisine: ["Kerala", "South Indian", "Vegetarian"],
    founder: { "@type": "Person", name: business.owner.name },
    ...(business.showFoundingYear ? { foundingDate: String(business.foundingYear) } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.lines.join(", "),
      addressRegion: "Kerala",
      addressCountry: business.address.country,
    },
    areaServed: { "@type": "AdministrativeArea", name: "Ernakulam, Kerala" },
    hasMap: business.google.directionsUrl,
    sameAs: [business.google.mapsShareUrl, business.social.facebook, business.social.instagram].filter(Boolean),
    hasMenu: `${siteUrl}/sadya`,
  };
}
