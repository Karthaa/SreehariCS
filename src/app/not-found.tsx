import Link from "next/link";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-5 py-24 text-center">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-4 font-display text-5xl font-semibold text-green-deep">This leaf is empty</h1>
      <p className="mt-4 text-lg text-ink-soft">The page you were looking for is not here. Try our Sadya menu, or message us directly.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/sadya" className="inline-flex min-h-11 items-center rounded-full bg-green px-6 py-3 font-semibold text-white hover:bg-green-deep">See the Sadya menu</Link>
        <WhatsAppButton variant="outline" />
      </div>
    </section>
  );
}
