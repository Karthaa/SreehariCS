import Image from "next/image";
import type { Photo } from "@/content/photos";

/**
 * One consistent treatment for every business photograph: fixed aspect,
 * cover crop, a fine gold keyline. Renders nothing when no genuine photo is
 * configured, so layouts must read complete without it.
 */
export default function PhotoFrame({ photo, ratio = "4/5", sizes = "(min-width: 1024px) 45vw, 100vw", caption, priority = false, className = "" }: { photo: Photo | null | undefined; ratio?: "4/5" | "4/3" | "3/2" | "1/1"; sizes?: string; caption?: string; priority?: boolean; className?: string }) {
  if (!photo) return null;
  const aspect = { "4/5": "aspect-[4/5]", "4/3": "aspect-[4/3]", "3/2": "aspect-[3/2]", "1/1": "aspect-square" }[ratio];
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden ${aspect} bg-rice-deep outline outline-1 outline-offset-[6px] outline-brass/35`}>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
      {caption && <figcaption className="mt-4 text-sm text-ink-soft">{caption}</figcaption>}
    </figure>
  );
}
