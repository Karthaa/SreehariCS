# Sreehari Pure Vegetarian Catering Service: website

The website for **Sreehari Pure Vegetarian Catering Service**, a Kerala vegetarian Sadya caterer in Ernakulam, Kerala. Tagline: *Tradition Served With Purity.*

Built with Next.js (App Router), TypeScript and Tailwind CSS. It is deployed to Cloudflare Workers with the OpenNext adapter. Every page is generated in advance, so the site needs no database and no paid Cloudflare services.

## What is on the site

| Page | Path |
| --- | --- |
| Home (hero, serving story, menu, packages, occasions, hospitality, reviews, Find Us, enquiry) | `/` |
| Our Sadya: interactive leaf and a guide to the dishes Sreehari commonly prepares | `/sadya` |
| Sadya packages and add-ons | `/packages` |
| Occasions | `/occasions` |
| Wedding Sadya landing page | `/occasions/wedding-sadya` |
| Onam Sadya landing page | `/occasions/onam-sadya` |
| Hospitality and serving | `/services` |
| About and founder | `/about` |
| Reviews | `/reviews` |
| Contact, enquiry form and location | `/contact` |
| Privacy | `/privacy` |
| Gallery (published automatically once photos are added) | `/gallery` |

Also generated: `sitemap.xml`, `robots.txt`, favicon, Open Graph image, and LocalBusiness and Menu structured data (JSON-LD).

## Editing business information

All business facts are in **`src/content/`**. Edit them there and every page updates.

| File | What it holds |
| --- | --- |
| `business.ts` | Name, tagline, owner, WhatsApp and phone, address, Google Maps and review links, hours, founding year |
| `menu.ts` | The recommended selection of Sadya dishes (Malayalam and English) and the menu notes |
| `packages.ts` | Sadya collections, prices (empty for now), guest tiers and add-ons |
| `occasions.ts` | Occasions, gallery photos, and customer testimonials |

The rules this site follows:

- Only genuine information is published. A value set to `null` is hidden until it is confirmed.
- **Prices:** set `pricePerLeaf` (rupees per guest) on a package to show "From ₹… per leaf". Add `tiers` for bulk rates. While a price is `null`, the site says "Quoted once we have discussed your requirements".
- **Founding year:** `foundingYear` is 2010, but it is hidden (`showFoundingYear: false`) until it is confirmed. A Facebook listing currently says "25 years", so the two need reconciling first.
- **Google review link:** `google.reviewWriteUrl` holds the official review link copied from the Google Business Profile ("Get more reviews" > Review link), checked on 30 Nov 2026. If the profile ever changes, copy the new link from the same place. Do not build this link by hand. Set it to `null` to fall back to the profile link.
- **Directions:** `google.directionsUrl` is the Google Maps place page copied from the business listing. The share link (`mapsShareUrl`) opens a Google Search page on desktop, so it is not used for directions.
- **Google map embed:** in Google Maps, open the business, choose Share, then Embed a map. Paste only the `src` URL from that code into `google.mapEmbedSrc`. The map then loads when a visitor taps "Show the map here".
- **Gallery:** put genuine Sreehari photos in `public/gallery/` (about 1600 px wide, WebP or JPEG) and list them in `gallery` in `occasions.ts`, with real alt text. The Gallery page and the home-page strip appear automatically. Never add stock or AI-generated food photos.
- **Occasion photos:** add a genuine photo to an occasion in `occasions.ts` with `photo: { src, alt, width, height }`. It then appears on the Occasions card and replaces the illustration on that occasion's page. Without one, the illustration stays; no placeholder is shown.
- **Menu wording:** the dishes are a recommended selection, a guide and source of ideas. There is no compulsory combination, and the site never states a number of dishes (no "N dishes" or "N curries" in content, headings, metadata or captions). The `number` field in `menu.ts` only orders the list and is never shown. Quote factors on the Packages page are in `quoteFactors` in `packages.ts`.
- **Business photographs:** `src/content/photos.ts` lists the photo slots (home, menu, founder, hospitality). Each is `null` until a genuine photo is added, and an empty slot shows nothing.
- **The Sreehari Experience (home carousel):** Sreehari's own words, in `src/content/reviews.ts`. These are not reviews: no names, portraits, places, quotes or ratings. Controls: Pause motion / Resume motion, previous / next, dots; motion stops on hover, focus or any interaction, and is off with reduced motion.
- **Genuine reviews:** `testimonials` in `occasions.ts`, shown word for word in the "On Google" block (home and /reviews) with the reviewer's public name and a link to Google. Only add real reviews.
- **Dish shortlist (/sadya):** optional; builds a WhatsApp message from chosen dishes and free-text requests. No prices, no cart.
- **Google review links:** "Read Google Reviews" uses `google.reviewsReadUrl` (the listing's Reviews tab in Google Maps); "Write a Google Review" uses `google.reviewWriteUrl` (the official link from the Business Profile). They are different links on purpose.
- **Review QR code:** `public/brand/google-review-qr.png` is Google's own QR from the Business Profile "Get more reviews" panel, redrawn at print size; `public/brand/google-review-card.png` is a printable card with it. Both are downloadable from /reviews. Scan-test before printing.
- **Testimonials:** add only genuine feedback, with the customer's permission, to `testimonials` in `occasions.ts`.

The Sadya artwork in `src/components/SadyaLeaf.tsx` is an illustration, and it is labelled as one on the site. Dish positions are plain numbers in that file. They follow the common Kerala layout and can be adjusted to match how the Sreehari team actually serves.

## Local development

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev            # http://localhost:3000
```

Checks:

```bash
npm run lint           # TypeScript type check
npm run build          # production build
npm start              # serve the build on http://localhost:3000
npm test               # in a second terminal: pages, metadata, links, sitemap, robots, WhatsApp number
BASE=https://your-domain npm test   # run the same checks against the live site
npm run preview        # build for Cloudflare and run it locally in the Workers runtime
```

## Environment variables

None of these are secrets. Set them in Cloudflare under **Workers & Pages → sreehari-catering → Settings → Variables and Secrets** (for builds: **Settings → Build → Variables**). For local work, copy `.env.example` to `.env.local`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Full site address, e.g. `https://sreeharicatering.in`. Used for canonical links, the sitemap and social previews. **Set this before the production build.** |
| `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` | Optional Cloudflare Web Analytics token. Leave it empty to turn analytics off. |

Never commit `.env`, `.dev.vars` or any API token. They are already listed in `.gitignore`.

## Deploying to Cloudflare Workers

### Option A: automatic deploys from GitHub (recommended)

1. In the Cloudflare dashboard, go to **Workers & Pages → Create → Import a repository**, and choose this GitHub repository.
2. Build command: `npx opennextjs-cloudflare build`. Deploy command: `npx opennextjs-cloudflare deploy`.
3. Add the build variable `NEXT_PUBLIC_SITE_URL`.
4. Save. Every push to `main` now builds and deploys automatically, and the site is live at `https://sreehari-catering.<your-account>.workers.dev`.

### Option B: deploy from your computer

```bash
npx wrangler login     # opens the browser to sign in to Cloudflare
npm run deploy
```

### Custom domain and HTTPS

1. Add the domain to Cloudflare (**Websites → Add a site**) and change the nameservers at your registrar to the two Cloudflare gives you.
2. In **Workers & Pages → sreehari-catering → Settings → Domains & Routes → Add → Custom domain**, enter the domain (and `www` if wanted). Cloudflare creates the DNS records and the HTTPS certificate for you.
3. Under **SSL/TLS → Edge Certificates**, turn on **Always Use HTTPS**.
4. Update `NEXT_PUBLIC_SITE_URL` to the new domain and redeploy.
5. In Google Search Console, add the domain, verify it with the DNS record it gives you, and submit `https://<domain>/sitemap.xml`.
6. Put the same website address on the Google Business Profile.

### Caching and cost

- Pages are pre-rendered and served from Cloudflare's edge. Files under `/_next/static` and `/brand` are cached for a year.
- No KV, R2, D1 or Cloudflare Images is used. Image optimisation is off (`images.unoptimized`) because Cloudflare's image resizing is a paid feature, so images are prepared at the right size before they are added.
- The Workers free plan covers 100,000 requests per day, which is ample for this site.

## Before launch checklist

- [ ] The name matches the Google Business Profile exactly (Google currently shows "…Catering Services", plural).
- [ ] The address wording matches the Google profile.
- [ ] Enquiry hours are confirmed (Google currently shows "Open 24 hours").
- [ ] The founding year is confirmed, then set `showFoundingYear: true`.
- [ ] The review link and map embed are pasted in from the Google dashboard.
- [ ] The founder story on `/about` is approved by Suresh Kartha.
- [ ] English dish names and descriptions in `menu.ts` are checked by the owner.
- [ ] Genuine photos are added to the gallery.
- [ ] `NEXT_PUBLIC_SITE_URL` is set to the real domain.
- [ ] On the live site: a test enquiry from a real phone reaches WhatsApp, Directions opens Google Maps, and the domain loads over HTTPS.
