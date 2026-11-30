import Image from "next/image";
import { gallery } from "@/content/occasions";

export default function GalleryGrid({ limit }: { limit?: number }) {
  const photos = limit ? gallery.slice(0, limit) : gallery;
  if (!photos.length) return null;
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {photos.map((p) => (
        <li key={p.src} className="aspect-[4/5] overflow-hidden bg-rice-deep">
          <Image src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" sizes="(min-width: 1024px) 33vw, 50vw" className="h-full w-full object-cover" />
        </li>
      ))}
    </ul>
  );
}
