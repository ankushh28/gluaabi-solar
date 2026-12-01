import Link from "next/link";
import type { ReactNode } from "react";
import Calculator from "@/components/Calculator";
import QuoteSection from "@/components/QuoteSection";
import SystemDiagram from "@/components/SystemDiagram";
import JsonLd from "@/components/JsonLd";
import { BuildingIcon, CheckCircle, FactoryIcon, HomeIcon, ShopIcon, WhatsAppIcon } from "@/components/icons";
import { AREAS, waLink } from "@/lib/site";
import { abs, faqSchema, ORG_ID, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Rooftop Solar in Jaipur: Price, ₹78,000 Subsidy & Free Site Visit | Gulaabi Solar",
  absolute: true,
  description:
    "Rooftop solar for Jaipur homes and businesses. See your system size, price and PM Surya Ghar subsidy in 10 seconds. Free site visit, JVVNL net meter paperwork handled.",
  path: "/",
});

const STEPS = [
  { t: "Free site visit", d: "We check your roof, shadow, wiring and last bills. No charge, no pressure.", time: "Within 48 hours" },
  { t: "Clear written quote", d: "Panel brand, inverter, structure, warranty: everything written down. No hidden costs.", time: "Same week" },
  { t: "Installation", d: "Strong structure made for Jaipur's wind and dust. Clean wiring and earthing.", time: "1–2 days on roof" },
  { t: "Net meter + subsidy", d: "We file with JVVNL and the PM Surya Ghar portal. The subsidy goes straight to your bank.", time: "~2–5 weeks" },
];

const PRICES = [
  { kw: 1, fit: "Bill around ₹1,500 · 2 panels", price: 65000, sub: 30000, save: "~₹950" },
  { kw: 2, fit: "Bill ₹2,000–2,500 · 4 panels", price: 124000, sub: 60000, save: "~₹1,900" },
  { kw: 3, fit: "Bill ₹3,000–3,500 · 6 panels", price: 180000, sub: 78000, save: "~₹2,800", pop: true },
  { kw: 5, fit: "Bill ₹5,000–6,000 · 10 panels", price: 285000, sub: 78000, save: "~₹4,700" },
];
const rs = (n: number) => "₹" + n.toLocaleString("en-IN");

const PARTS = [
  { t: "Solar panels", d: "TOPCon or Mono PERC panels made in India (DCR), on a rust-proof galvanised structure." },
  { t: "Inverter", d: "Turns solar DC into AC for your home. Has a mobile app so you can see units made every day." },
  { t: "Net meter", d: "A two-way JVVNL meter. Extra units go to the grid and come off your bill." },
  { t: "JVVNL grid", d: "At night you use grid power as usual. No battery needed for an on-grid system." },
];

const FAQS: { q: string; a: string; node?: ReactNode }[] = [
  {
    q: "Will solar work during a power cut?",
    a: "A normal on-grid system switches off during a power cut for safety. If you want backup, ask for a hybrid system with a battery. It costs more, and we'll tell you honestly whether you need it.",
    node: <>A normal on-grid system switches off during a power cut for safety. If you want backup, ask for a <b>hybrid</b> system with a battery. It costs more, and we&apos;ll tell you honestly whether you need it.</>,
  },
  {
    q: "How much roof space do I need?",
    a: "About 100 sq ft of shadow-free roof per kW. A 3 kW system needs roughly 300 sq ft. Water tanks and stair rooms are fine. We design around them.",
  },
  {
    q: "How do I get the ₹78,000 subsidy?",
    a: "We apply for you on the PM Surya Ghar portal. After installation, JVVNL inspects and fits the net meter, then the subsidy comes directly to your bank account, usually within 30 days.",
    node: <>We apply for you on the PM Surya Ghar portal. After installation, JVVNL inspects and fits the net meter, then the subsidy comes directly to your bank account, usually within 30 days. <Link href="/subsidy/">Full subsidy guide →</Link></>,
  },
  {
    q: "Is the subsidy ending?",
    a: "The current scheme officially runs until 31 March 2027. An extension is being discussed but isn't confirmed. If you want the subsidy, start early, because JVVNL approvals take a few weeks.",
    node: <>The current scheme officially runs until <b>31 March 2027</b>. An extension is being discussed but isn&apos;t confirmed. If you want the subsidy, start early, because JVVNL approvals take a few weeks.</>,
  },
  {
    q: "What about Jaipur's dust?",
    a: "Dust can cut output by 15–25%. Wash the panels with plain water every 2–3 weeks, in the early morning or evening when they are cool.",
  },
  {
    q: "Can I pay in EMI?",
    a: "Yes. Banks give collateral-free solar loans up to ₹2 lakh for systems up to 3 kW, at about 7% interest. Often the EMI is less than the bill you save.",
  },
];

const offers = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Rooftop solar system prices in Jaipur",
  itemListElement: PRICES.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Product",
      name: `${p.kw} kW on-grid rooftop solar system`,
      description: `${p.kw} kW rooftop solar for Jaipur homes with DCR panels. PM Surya Ghar subsidy ${rs(p.sub)}.`,
      brand: { "@id": ORG_ID },
      offers: {
        "@type": "Offer",
        price: p.price,
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        areaServed: "Jaipur",
        url: abs("/#prices"),
      },
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={[faqSchema(FAQS), offers]} />

      {/* ============ HERO ============ */}
      <section className="hero" id="calculator">
        <div className="wrap">
          <div className="hero-text">
            <span className="pill"><span className="dot" /> Free site visits across Jaipur</span>
            <h1>Your roof can pay your <em>bijli bill.</em></h1>
            <p className="lead">
              Rooftop solar for Jaipur homes and businesses. Clear price, ₹78,000 government subsidy, and we handle the JVVNL paperwork.
            </p>
            <p className="hindi" lang="hi">बिल बताइए, हम बताएँगे कितना सोलर लगेगा।</p>
          </div>
          <div className="hero-more">
            <ul className="ticks">
              <li><CheckCircle />Subsidy-eligible Indian (DCR) panels from top brands</li>
              <li><CheckCircle />Net meter application with JVVNL done for you</li>
              <li><CheckCircle />Easy EMI: bank loans at about 7% for systems up to 3 kW</li>
            </ul>
            <div className="hero-actions">
              <a className="btn btn-sun" href="#quote">Book free site visit</a>
              <a className="btn btn-line" href={waLink()} target="_blank" rel="noopener">
                <WhatsAppIcon style={{ color: "#1fa855" }} />
                WhatsApp us
              </a>
            </div>
            <div className="hero-stats">
              <div><b>4.5 units</b><span>per kW per day in Jaipur</span></div>
              <div><b>3–4 yrs</b><span>typical payback</span></div>
              <div><b>25 yrs</b><span>panel life</span></div>
            </div>
          </div>
          <Calculator />
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="alt">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">How it works</span>
            <h2>From first call to free electricity in about a month</h2>
            <p>You make one call. We handle the survey, installation, JVVNL and the subsidy.</p>
          </div>
          <div className="steps">
            {STEPS.map((s, i) => (
              <div className="step reveal" key={s.t}>
                <div className="n">{i + 1}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                <span className="time">{s.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PRICES ============ */}
      <section id="prices">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Price list · Jaipur 2026</span>
            <h2>Honest prices, before you even call</h2>
            <p>On-grid systems with DCR panels, inverter, structure, wiring and installation. The JVVNL net meter fee is paid separately to JVVNL.</p>
          </div>
          <div className="prices">
            {PRICES.map(p => (
              <div className={p.pop ? "price pop reveal" : "price reveal"} key={p.kw}>
                <div className="kw">{p.kw} <small>kW</small></div>
                <div className="fit">{p.fit}</div>
                <dl>
                  <div><dt>System price</dt><dd>{rs(p.price)}</dd></div>
                  <div className="sub"><dt>Subsidy</dt><dd>− {rs(p.sub)}</dd></div>
                  <div className="pay"><dt>You pay</dt><dd>{rs(p.price - p.sub)}</dd></div>
                </dl>
                <div className="save">Saves {p.save} / month</div>
              </div>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 18 }}>
            Prices are typical ranges and change with panel brand, roof height and structure type. Subsidy as per PM Surya Ghar for homes.{" "}
            <Link href="/subsidy/">How the subsidy works →</Link>
          </p>
        </div>
      </section>

      {/* ============ WHAT'S INSIDE ============ */}
      <section className="dark">
        <div className="wrap parts">
          <div>
            <span className="eyebrow" style={{ color: "var(--sun)" }}>What you get</span>
            <h2>A solar system is just 4 parts</h2>
            <p className="muted" style={{ marginBottom: 28 }}>No jargon. Here&apos;s what goes on your roof and where the power goes.</p>
            <div className="parts-list">
              {PARTS.map((p, i) => (
                <div className="part reveal" key={p.t}>
                  <div className="num">{i + 1}</div>
                  <div><h3>{p.t}</h3><p>{p.d}</p></div>
                </div>
              ))}
            </div>
          </div>
          <SystemDiagram />
        </div>
      </section>

      {/* ============ WHO WE SERVE ============ */}
      <section>
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Who it&apos;s for</span>
            <h2>Solar for every kind of roof in Jaipur</h2>
          </div>
          <div className="cards">
            <a className="card reveal" href="#calculator">
              <div className="ic sun"><HomeIcon /></div>
              <h3>Homes</h3>
              <p>1–10 kW systems. Get up to ₹78,000 back from the government.</p>
              <span className="more">Check my size →</span>
            </a>
            <a className="card reveal" href="#quote">
              <div className="ic pink"><BuildingIcon /></div>
              <h3>Societies &amp; apartments</h3>
              <p>Power for lifts, pumps and common lights. Cuts maintenance charges.</p>
              <span className="more">Talk to us →</span>
            </a>
            <Link className="card reveal" href="/business/">
              <div className="ic green"><ShopIcon /></div>
              <h3>Shops, schools, hospitals</h3>
              <p>Big daytime bills, so solar pays back fastest. Tax benefits too.</p>
              <span className="more">Solar for business →</span>
            </Link>
            <Link className="card reveal" href="/business/">
              <div className="ic night"><FactoryIcon /></div>
              <h3>Factories</h3>
              <p>VKIA, Sitapura, Bagru, Jhotwara. 50 kW to 1 MW rooftop and ground plants.</p>
              <span className="more">Solar for business →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ AREAS ============ */}
      <section className="alt" style={{ padding: "64px 0" }}>
        <div className="wrap">
          <div className="section-head reveal" style={{ marginBottom: 24 }}>
            <span className="eyebrow">Jaipur only</span>
            <h2>We work only in Jaipur, so we&apos;re never far away</h2>
            <p>Free site visits in all these areas and nearby.</p>
          </div>
          <div className="areas reveal">
            {AREAS.map(a => <span key={a}>{a}</span>)}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section>
        <div className="wrap faq-grid">
          <div className="reveal">
            <span className="eyebrow">Questions</span>
            <h2>What people in Jaipur ask us</h2>
            <p className="muted">
              Didn&apos;t find your question? <a href={waLink()} target="_blank" rel="noopener">Ask us on WhatsApp</a>.
            </p>
          </div>
          <div className="faq">
            {FAQS.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.node ?? f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ QUOTE FORM ============ */}
      <section className="alt" id="quote">
        <div className="wrap">
          <QuoteSection variant="home" />
        </div>
      </section>
    </>
  );
}
