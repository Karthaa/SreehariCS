import WhatsAppButton from "./WhatsAppButton";
import Link from "next/link";
import { LeafPattern } from "./Section";

export default function CtaBand({ title = "Planning a Sadya?", text = "Tell us the date, venue and guest count. We will reply on WhatsApp with a quote.", message }: { title?: string; text?: string; message?: string }) {
  return (
    <section className="relative overflow-hidden bg-green-deep text-rice">
      <LeafPattern />
      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">{title}</h2>
          <p className="mt-3 text-lg text-rice/80">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton size="lg" message={message} />
          <Link href="/contact#enquire" className="inline-flex min-h-11 items-center rounded-full border border-rice/30 px-6 py-3 font-semibold text-rice hover:bg-rice hover:text-green-deep">
            Detailed enquiry form
          </Link>
        </div>
      </div>
    </section>
  );
}
