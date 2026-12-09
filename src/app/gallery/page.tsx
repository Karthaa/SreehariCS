import { notFound } from "next/navigation";
import { gallery } from "@/content/occasions";
import GalleryGrid from "@/components/GalleryGrid";
import { PageHero, Section } from "@/components/Section";
import CtaBand from "@/components/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Gallery", description: "Real photos from Sreehari pure vegetarian Kerala Sadya services in Ernakulam: tables laid with banana leaves, ready for the guests.", path: "/gallery" });

export default function GalleryPage() {
  // The gallery is published only once genuine Sreehari photos are added.
  if (!gallery.length) notFound();
  return (
    <>
      <PageHero crumbs={[{ name: "Gallery", path: "/gallery" }]} title="Our Sadya, at real occasions" />
      <Section><GalleryGrid /></Section>
      <CtaBand />
    </>
  );
}
