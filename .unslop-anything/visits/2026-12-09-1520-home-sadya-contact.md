Dr. Unslopovich's diagnosis
Verdict: A caterer that already knows its own leaf; what is left is a gold eyebrow on every section and a green glow under every button.
Stack: Next.js 16 (App Router), Tailwind CSS 4, Cloudflare Workers via OpenNext. Web site, light theme only.
Reviewed: /, /sadya and /contact; top task "start a WhatsApp enquiry". Running production build at 375, 768, 1280 and 1920 wide, at 200% zoom, in dark preference, with reduced motion. Keyboard tab order checked from the top of the home page. DOM probe on 18 views. Profile: web site with source.
Score: 22/24 Discharged  Task path 3 · Truth 4 · Native fit 4 · States 4 · Access 4 · Specificity 3
After: 22/24 Discharged  Task path 3 · Truth 4 · Native fit 4 · States 4 · Access 4 · Specificity 3 (the fixes are below the size of a score point; the eyebrow, which holds Specificity at 3, is under Ask first)
Performance: Not profiled. Static read: the hero poster is a plain img with fetchPriority high and the film loads only on desktop after page load; the palada image has width and height; fonts use display swap and the Malayalam face is not preloaded. No leads.

Minor (fixed)
- src/components/WhatsAppButton.tsx:16 and src/components/EnquiryForm.tsx submit button: coloured green glow shadow under the main WhatsApp buttons (glow-shadow) -> soft neutral shadow. Fixed.
- src/components/FindUs.tsx:19: map pin in a tinted circle, the icon-tile default -> pin inline in kasavu gold. Fixed.
- src/components/ReviewCarousel.tsx:186: carousel dots use transition-all and animate their width -> colour transition only. Fixed.
- src/components/EnquiryForm.tsx textarea: detector flagged placeholder-label, but the field has a <label htmlFor>. False positive, silenced inline.

Ask first
- src/app/globals.css:70 (.eyebrow): tracked gold capitals with a short rule above almost every heading on all three pages. It is the most template-like element left; the fresh-look reviewer named it first. Proposal: drop the eyebrows that only repeat the nav or the heading ("Contact", "Our Sadya", "Find us", "Enquiry form"), and set the rest in sentence case without letter spacing, keeping the short gold rule as the kasavu note. Changes the look of every page.
- src/components/Header.tsx:515: below 640px the header has no WhatsApp action, only the menu; the sticky WhatsApp/Call bar appears only after scrolling up. A returning visitor mid-page on a phone has to discover that gesture. Proposal: a compact WhatsApp icon button beside the menu on phones. Changes a frequently used control.
- src/app/page.tsx:39: the home hero headline runs to four lines at 1280 because the hero film column is wide (by design since "Larger hero visual"). Proposal: widen the text column slightly so the headline takes three lines. Changes the hero layout.
- src/components/ReviewCarousel.tsx: the Experience carousel carries pause, previous/next, dots and a count for five short business-written cards. Proposal: show them as a plain list or two-column grid. Changes a home page section.
- src/app/contact/page.tsx:26: the large serif phone number sits beside a WhatsApp button that goes to the same number. Proposal: keep one. Changes the contact hero.

Waived
- AI hero film, poster and illustrations, with the Gemini sparkle visible: kept because each is labelled "AI illustration" and the watermark must stay. Recorded in the chart.

Worth keeping
- WhatsApp in the first screen of all three pages, with the message pre-filled, and an honest note that nothing is sent until the visitor presses Send.
- Malayalam dish names set in Noto Sans Malayalam with lang="ml", the kasavu rule, the banana-leaf illustration and the dish shortlist: this site could not belong to another caterer.
- The form: real labels, errors next to fields in words, focus moved to the first error, data kept.
- Contrast: zero failures across 18 probed views. No horizontal scroll at any width or at 200%. Visible focus on every tab stop checked.

Not checked
- Performance: not profiled (no Lighthouse run, no field data).
- Real devices and screen readers: checked with Chrome emulation and the DOM probe only; no VoiceOver or TalkBack pass.
- Dark mode: the site is light only; it renders the same with a dark preference, which is fine for a site.
- Pages outside the scope (/packages, /occasions, /services, /about, /reviews, /privacy), except by the site smoke test.

Self-check
1. Cover the logo: the after screens still carry the leaf, Malayalam, kasavu and Sadya content; they could not be another product.
2. Neighbour test: a competitor would get the same eyebrow system; that decision is under Ask first.
3. Containers: one tinted circle removed.
4. Colours: the green glow is gone; colour stays with the brand roles and the WhatsApp action.
5. Dots: carousel dots show position and have Previous/Next and a count as text.
6. Task: every WhatsApp control is in the same place and reachable by one Tab.
7. Detector after: two hits left, both the eyebrow (Ask first, and /occasions out of scope). record.js --check: 20/20 links, 31/31 handlers, 18/18 ids, 12/12 routes, 46/46 files kept.
8. Fresh look: the reviewer named the eyebrows, the carousel controls, the duplicated phone number and the missing WhatsApp in the phone header; all are under Ask first because each changes the look or a control. Its note that the sadya Add buttons are small does not hold: they are 44px tall and 88px wide.
9. Not checked: listed above.
