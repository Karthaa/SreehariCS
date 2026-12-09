import { business } from "@/content/business";
import { PhoneIcon } from "./icons";

/** Click-to-call. Renders nothing while business.callsEnabled is false. */
export default function CallButton({ className = "" }: { className?: string }) {
  if (!business.callsEnabled) return null;
  return (
    <a href={`tel:${business.phone.tel}`} className={`btn btn-outline ${className}`}>
      <PhoneIcon /> Call {business.phone.display}
    </a>
  );
}
