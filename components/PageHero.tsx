import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "./JsonLd";
import { breadcrumb } from "@/lib/seo";

/** Inner-page header with visible breadcrumbs + BreadcrumbList schema. */
export default function PageHero({
  crumbs,
  title,
  children,
}: {
  crumbs: { name: string; path: string }[];
  title: string;
  children?: ReactNode;
}) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <div className="page-hero">
      <JsonLd data={breadcrumb(all)} />
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          {all.map((c, i) =>
            i < all.length - 1 ? (
              <span key={c.path}><Link href={c.path}>{c.name}</Link> / </span>
            ) : (
              <span key={c.path} aria-current="page">{c.name}</span>
            )
          )}
        </nav>
        <h1>{title}</h1>
        {children}
      </div>
    </div>
  );
}
