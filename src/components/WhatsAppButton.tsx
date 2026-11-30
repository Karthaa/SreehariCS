import { whatsappLink, defaultEnquiryMessage } from "@/content/business";
import { WhatsAppIcon } from "./icons";

type Props = {
  message?: string;
  label?: string;
  variant?: "solid" | "outline" | "light";
  className?: string;
  size?: "md" | "lg";
};

export default function WhatsAppButton({ message = defaultEnquiryMessage, label = "Enquire on WhatsApp", variant = "solid", className = "", size = "md" }: Props) {
  const base = "inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-colors duration-200 min-h-11";
  const sizes = size === "lg" ? "px-7 py-3.5 text-base" : "px-5 py-2.5 text-[0.95rem]";
  const styles = {
    solid: "bg-whatsapp text-white hover:bg-green-deep shadow-[0_8px_24px_-10px_rgba(18,140,74,.7)]",
    outline: "border border-green/30 text-green-deep hover:bg-green hover:text-white",
    light: "bg-rice text-green-deep hover:bg-white",
  }[variant];
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={`${base} ${sizes} ${styles} ${className}`} data-track="whatsapp">
      <WhatsAppIcon />
      <span>{label}</span>
      <span className="sr-only"> (opens WhatsApp)</span>
    </a>
  );
}
