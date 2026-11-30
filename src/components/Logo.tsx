import Image from "next/image";
import { business } from "@/content/business";

/** The supplied logo, used unchanged (white margins trimmed only). */
export default function Logo({ className = "h-14 w-auto", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/sreehari-logo.webp"
      alt={business.logoAlt}
      width={336}
      height={250}
      priority={priority}
      className={className}
    />
  );
}
