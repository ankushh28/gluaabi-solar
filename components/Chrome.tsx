"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE, telLink, waLink } from "@/lib/site";
import { MenuIcon, PhoneIcon } from "./icons";

const clean = (p: string | null) => (p && p !== "/" ? p.replace(/\/$/, "") : "/");

function useDaysLeft() {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    setDays(Math.ceil((new Date(SITE.schemeEnds + "T23:59:59+05:30").getTime() - Date.now()) / 864e5));
  }, []);
  return days;
}

export function Topbar() {
  const path = clean(usePathname());
  const days = useDaysLeft();
  // The home subsidy doesn't apply to businesses, so no banner there.
  if (path === "/business") return null;
  // After the deadline, hide the banner rather than show stale information.
  if (days !== null && days <= 0) return null;
  return (
    <div className="topbar">
      <div className="wrap">
        <span className="deadline">
          PM Surya Ghar home subsidy ends 31 Mar 2027{days !== null && <> · <b>{days} days left</b></>}
        </span>
      </div>
    </div>
  );
}

const NAV = [
  { href: "/#calculator", label: "Calculator" },
  { href: "/#prices", label: "Prices" },
  { href: "/subsidy/", label: "Subsidy", match: "/subsidy" },
  { href: "/business/", label: "For Business", match: "/business" },
  { href: "/blog/", label: "Guides", match: "/blog" },
];

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label={`${SITE.name} home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo-mark" src="/logo.svg" alt="" width={34} height={34} />
      <span>
        {SITE.name}
        <small>ROOFTOP SOLAR · JAIPUR</small>
      </span>
    </Link>
  );
}

export function Header() {
  const path = clean(usePathname());
  const [open, setOpen] = useState(false);
  const isBiz = path === "/business";
  useEffect(() => setOpen(false), [path]);

  return (
    <header className="header">
      <div className="wrap">
        <Logo />
        <nav className={open ? "nav open" : "nav"} id="nav" aria-label="Main">
          {NAV.map(n => {
            const current = n.match && (path === n.match || path.startsWith(n.match + "/"));
            const props = { className: undefined, "aria-current": current ? ("page" as const) : undefined, onClick: () => setOpen(false) };
            return n.href.includes("#") ? (
              <a key={n.href} href={n.href} {...props}>{n.label}</a>
            ) : (
              <Link key={n.href} href={n.href} {...props}>{n.label}</Link>
            );
          })}
        </nav>
        <div className="header-cta">
          <a className="call-link" href={telLink}>
            <PhoneIcon />
            <span>{SITE.phoneLabel}</span>
          </a>
          <a className="btn btn-sun" href={isBiz ? "#quote" : "/#quote"}>
            {isBiz ? "Free energy audit" : "Free site visit"}
          </a>
          <button
            className="menu-btn"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(o => !o)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </header>
  );
}

export function MobileBar() {
  const path = clean(usePathname());
  const isBiz = path === "/business";
  return (
    <div className="mbar">
      <a className="btn btn-line" href={telLink}>Call</a>
      <a className="btn btn-wa" href={waLink()} target="_blank" rel="noopener">WhatsApp</a>
      <a className="btn btn-sun" href={isBiz ? "#quote" : "/#quote"}>{isBiz ? "Free audit" : "Free visit"}</a>
    </div>
  );
}

/* Fade-in on scroll. Without JS everything is simply visible. */
export function RevealObserver() {
  const path = usePathname();
  useEffect(() => {
    document.documentElement.classList.add("js");
    const els = Array.from(document.querySelectorAll(".reveal:not(.in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach(el => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
