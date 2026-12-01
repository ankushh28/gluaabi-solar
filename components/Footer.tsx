import Link from "next/link";
import { SITE, telLink, waLink } from "@/lib/site";
import { POSTS } from "@/lib/posts";
import { Logo } from "./Chrome";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="cols">
          <div>
            <Logo />
            <p>
              Rooftop solar for homes and businesses in Jaipur. We work with PM Surya Ghar registered installers and
              JVVNL empanelled vendors.
            </p>
          </div>
          <div>
            <h4>Solar</h4>
            <ul>
              <li><a href="/#calculator">Solar calculator</a></li>
              <li><a href="/#prices">Price list</a></li>
              <li><Link href="/subsidy/">PM Surya Ghar subsidy</Link></li>
              <li><Link href="/business/">Solar for business</Link></li>
            </ul>
          </div>
          <div>
            <h4>Guides</h4>
            <ul>
              {POSTS.slice(0, 4).map(p => (
                <li key={p.slug}><Link href={`/blog/${p.slug}/`}>{p.short}</Link></li>
              ))}
              <li><Link href="/blog/">All guides</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={telLink}>{SITE.phoneLabel}</a></li>
              <li><a href={waLink()} target="_blank" rel="noopener">WhatsApp</a></li>
              <li>Jaipur, Rajasthan</li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} {SITE.name}, Jaipur. Prices and savings are estimates.</span>
          <span>Not a government website. <Link href="/privacy/">Privacy policy</Link></span>
        </div>
      </div>
    </footer>
  );
}
