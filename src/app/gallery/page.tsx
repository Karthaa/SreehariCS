import { notFound } from "next/navigation";
import { gallery } from "@/content/occasions";
import GalleryGrid from "@/components/GalleryGrid";
import { PageHero, Section } from "@/components/Section";
import CtaBand from "@/components/CtaBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Gallery", description: "A real photo from a Sreehari pure vegetarian Kerala Sadya service, with guests seated at long tables.", path: "/gallery" });

export default function GalleryPage() {
  // The gallery is published only once genuine Sreehari photos are added.
  if (!gallery.length) notFound();
  return (
    <>
      <PageHero crumbs={[{ name: "Gallery", path: "/gallery" }]} title="A real Sreehari Sadya service" />
      <Section><GalleryGrid /></Section>
      <CtaBand />
    </>
  );
}
