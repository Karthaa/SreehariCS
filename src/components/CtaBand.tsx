import WhatsAppButton from "./WhatsAppButton";
import Link from "next/link";
import { Ornament } from "./Section";

/** Closing invitation on inner pages. Ivory, so pages don't end in two stacked dark blocks before the footer. */
export default function CtaBand({ title = "Planning a Sadya?", text = "Share your date, venue and approximate guest count on WhatsApp, and we will talk through the arrangements with you.", message }: { title?: string; text?: string; message?: string }) {
  return (
    <section className="bg-rice-deep">
      <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8 sm:py-24">
        <Ornament className="mx-auto max-w-xs" />
        <h2 className="mt-8 font-display text-4xl leading-tight font-semibold text-balance text-green-deep sm:text-5xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">{text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <WhatsAppButton size="lg" label="Check your date on WhatsApp" message={message ?? "Namaskaram, I would like to check if Sreehari is available for my Sadya date."} />
          <Link href="/contact#enquire" className="btn btn-outline">
            Use the enquiry form
          </Link>
        </div>
      </div>
    </section>
  );
}
