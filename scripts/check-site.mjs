// Smoke test for a running build: `npm run build && npm start`, then `npm test`.
// Set BASE to test another host, e.g. BASE=https://your-domain npm test
const BASE = (process.env.BASE || "http://localhost:3000").replace(/\/$/, "");
const pages = ["/", "/sadya", "/kerala-sadya-catering", "/wedding-catering", "/onam-sadya-catering", "/housewarming-catering", "/family-function-catering", "/pure-vegetarian-catering", "/areas", "/packages", "/occasions", "/services", "/about", "/reviews", "/contact", "/privacy", "/gallery"];
// Renamed URLs must answer with a permanent redirect to the new page.
const moved = { "/occasions/wedding-sadya": "/wedding-catering", "/occasions/onam-sadya": "/onam-sadya-catering" };
let failures = 0;
const fail = (m) => { failures++; console.log("FAIL", m); };
const ok = (m) => console.log("ok  ", m);

const seenLinks = new Set();
for (const path of pages) {
  const res = await fetch(BASE + path);
  if (res.status !== 200) { fail(`${path} returned ${res.status}`); continue; }
  const html = await res.text();
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (!title) fail(`${path} has no <title>`);
  if (!desc || desc.length < 50) fail(`${path} description missing or short`);
  if (!canon) fail(`${path} has no canonical link`);
  if (h1 !== 1) fail(`${path} has ${h1} <h1> elements`);
  if (!html.includes("application/ld+json")) fail(`${path} has no JSON-LD`);
  for (const m of html.matchAll(/href="(https:\/\/wa\.me\/[^"]*)"/g)) {
    const u = new URL(m[1].replace(/&amp;/g, "&"));
    if (u.pathname !== "/919633149274") fail(`${path} WhatsApp link has wrong number: ${u.pathname}`);
  }
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) seenLinks.add(m[1]);
  if (/lorem|placeholder text|TODO/i.test(html.replace(/placeholder="[^"]*"/g, ""))) fail(`${path} contains placeholder text`);
  ok(`${path}  "${title}"`);
}
for (const link of seenLinks) {
  if (link.startsWith("/_next")) continue;
  const res = await fetch(BASE + link, { redirect: "manual" });
  if (res.status >= 400) fail(`internal link ${link} returned ${res.status}`);
}
ok(`${seenLinks.size} internal links checked`);
const sm = await fetch(BASE + "/sitemap.xml");
const smText = await sm.text();
if (sm.status !== 200 || !smText.includes("<urlset")) fail("sitemap.xml missing"); else ok(`sitemap.xml (${(smText.match(/<loc>/g) || []).length} URLs)`);
const rb = await fetch(BASE + "/robots.txt");
const rbText = await rb.text();
if (rb.status !== 200 || !/Sitemap:/i.test(rbText)) fail("robots.txt missing sitemap line"); else ok("robots.txt");
for (const [from, to] of Object.entries(moved)) {
  const r = await fetch(BASE + from, { redirect: "manual" });
  const loc = r.headers.get("location") || "";
  if (r.status !== 301 || !loc.endsWith(to)) fail(`${from} returned ${r.status} -> ${loc}, expected 301 -> ${to}`); else ok(`${from} 301 -> ${to}`);
}
const nf = await fetch(BASE + "/this-page-does-not-exist");
if (nf.status !== 404) fail(`unknown page returned ${nf.status}, expected 404`); else ok("404 page");
const g = await fetch(BASE + "/gallery");
ok(`/gallery returns ${g.status} (404 until genuine photos are added)`);

console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
