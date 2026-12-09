import Image from "next/image";
import { gallery } from "@/content/occasions";

export default function GalleryGrid({ limit }: { limit?: number }) {
  const photos = limit ? gallery.slice(0, limit) : gallery;
  if (!photos.length) return null;
  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {photos.map((p) => (
        <li key={p.src}>
          <figure>
            <Image src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" sizes="(min-width: 640px) 50vw, 100vw" className="h-auto w-full bg-rice-deep" />
            {p.caption && <figcaption className="mt-2 text-sm text-ink-soft">{p.caption}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  );
}
