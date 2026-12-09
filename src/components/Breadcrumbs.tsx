import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";

/** Visible breadcrumb trail plus matching BreadcrumbList data. The last crumb is the current page. */
export default function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm text-ink-soft">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <ol className="flex flex-wrap items-center gap-x-2">
        <li><Link href="/" className="inline-flex min-h-11 items-center hover:text-green-deep hover:underline underline-offset-4">Home</Link></li>
        {crumbs.map((c, i) => (
          <li key={c.path} className="flex items-center gap-x-2">
            <span aria-hidden="true" className="text-brass">/</span>
            {i === crumbs.length - 1 ? (
              <span aria-current="page" className="text-green-deep">{c.name}</span>
            ) : (
              <Link href={c.path} className="inline-flex min-h-11 items-center hover:text-green-deep hover:underline underline-offset-4">{c.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
