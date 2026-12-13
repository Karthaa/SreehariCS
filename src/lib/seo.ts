import type { Metadata } from "next";
import { business, siteUrl } from "@/content/business";

export function pageMeta({ title, description, path, absoluteTitle = false }: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  const url = `${siteUrl}${path === "/" ? "/" : path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: business.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: "/og-photo.jpg", width: 1200, height: 630, alt: "A Sreehari Sadya service: tables laid with banana leaves in a dining hall" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-photo.jpg"] },
  };
}

/** Site-wide structured data as one @graph. Every URL and @id comes from siteUrl. */
export function siteGraph() {
  const maps = business.google.directionsUrl;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: business.name,
        inLanguage: "en-IN",
        publisher: { "@id": `${siteUrl}/#org` },
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#org`,
        name: business.name,
        url: `${siteUrl}/`,
        logo: { "@type": "ImageObject", url: `${siteUrl}/brand/sreehari-logo.png` },
        sameAs: [maps, business.social.facebook].filter(Boolean),
      },
      {
        // schema.org has no "Caterer" type; FoodEstablishment is the LocalBusiness
        // subtype for businesses that prepare and serve food.
        "@type": ["FoodEstablishment", "LocalBusiness"],
        "@id": `${siteUrl}/#business`,
        name: business.name,
        // The Google Business Profile name, so search and AI tools match the two.
        alternateName: ["Sreehari Pure Vegetarian Catering Services", "Sreehari Catering"],
        slogan: business.tagline,
        description: `Pure vegetarian Kerala Sadya catering, served on banana leaf, for weddings, engagements, housewarmings, Onam and family functions. Based in Ernakulam, catering in ${business.areasServed.filter((a) => a !== "Ernakulam").join(", ")}.`,
        url: `${siteUrl}/`,
        logo: `${siteUrl}/brand/sreehari-logo.png`,
        image: [`${siteUrl}/photos/sadya-service-dining-hall.webp`, `${siteUrl}/og-photo.jpg`],
        telephone: business.phone.tel,
        email: business.email,
        servesCuisine: ["Kerala", "South Indian", "Vegetarian"],
        founder: { "@type": "Person", name: business.owner.name },
        ...(business.showFoundingYear ? { foundingDate: String(business.foundingYear) } : {}),
        address: {
          "@type": "PostalAddress",
          streetAddress: business.address.lines.join(", "),
          addressLocality: "Ernakulam",
          addressRegion: "Kerala",
          addressCountry: business.address.country,
        },
        areaServed: [
          ...business.areasServed.map((name) => (name === "Ernakulam" ? { "@type": "AdministrativeArea", name: "Ernakulam district, Kerala" } : { "@type": "City", name })),
          ...business.partAreas.map((name) => ({ "@type": "AdministrativeArea", name: `${name} district, Kerala` })),
        ],
        ...(business.hours
          ? {
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                opens: business.opens,
                closes: business.closes,
              },
            }
          : {}),
        hasMap: maps,
        sameAs: [maps, business.social.facebook].filter(Boolean),
        hasMenu: `${siteUrl}/sadya`,
        parentOrganization: { "@id": `${siteUrl}/#org` },
      },
    ],
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${siteUrl}${c.path === "/" ? "/" : c.path}` })),
  };
}

/** Service data for a service page; the provider is the business node in the site graph. */
export function serviceJsonLd({ name, path, description }: { name: string; path: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}${path}#service`,
    name,
    serviceType: "Catering",
    description,
    url: `${siteUrl}${path}`,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: { "@type": "AdministrativeArea", name: "Ernakulam district, Kerala" },
  };
}
