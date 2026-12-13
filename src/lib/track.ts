/**
 * GA4 measurement ID. Analytics is off unless NEXT_PUBLIC_GA_ID is set at
 * build time: with it unset, no script loads, no cookies are set and track()
 * does nothing.
 */
export const gaId = process.env.NEXT_PUBLIC_GA_ID || "";

/**
 * Microsoft Clarity project ID (heatmaps). Off unless NEXT_PUBLIC_CLARITY_ID
 * is set at build time. Masking is set in the Clarity project (Strict), so
 * typed text and numbers are never recorded.
 */
export const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID || "";

type Gtag = (...args: unknown[]) => void;

/** Sends a GA4 event if analytics is on. Never pass personal details. */
export function track(name: "whatsapp_click" | "call_click" | "enquiry_submit", params: Record<string, string> = {}) {
  const g = (window as unknown as { gtag?: Gtag }).gtag;
  if (gaId && g) g("event", name, params);
}
