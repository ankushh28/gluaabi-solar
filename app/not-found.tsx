import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section>
      <div className="wrap" style={{ textAlign: "center", maxWidth: 560 }}>
        <span className="eyebrow">404</span>
        <h1>This page isn&apos;t here</h1>
        <p className="muted">The link may be old. Try the calculator or go back home.</p>
        <div className="hero-actions" style={{ justifyContent: "center", marginTop: 20 }}>
          <Link className="btn btn-sun" href="/">Go to home</Link>
          <a className="btn btn-line" href="/#calculator">Solar calculator</a>
        </div>
      </div>
    </section>
  );
}
