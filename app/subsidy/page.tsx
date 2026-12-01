import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { waLink } from "@/lib/site";
import { abs, faqSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "PM Surya Ghar Subsidy in Jaipur 2026: ₹78,000, Steps & Documents",
  description:
    "How to get the PM Surya Ghar rooftop solar subsidy in Jaipur: amount by kW, who can apply, documents, JVVNL steps and the 31 March 2027 deadline.",
  path: "/subsidy/",
});

const STEPS = [
  ["Register on the portal", "Sign up on pmsuryaghar.gov.in with your K number and mobile. We can do this with you."],
  ["JVVNL feasibility approval", "JVVNL checks your connection and approves. Usually 1–3 weeks."],
  ["Installation", "A registered vendor installs DCR panels and the inverter. 1–2 days on the roof."],
  ["Net meter", "The installation details are uploaded, and JVVNL inspects and fits a two-way net meter."],
  ["Commissioning certificate", "Generated on the portal once the net meter is live."],
  ["Subsidy in your bank", "Submit bank details on the portal. Money usually arrives within 30 days."],
];

const howTo = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to get the PM Surya Ghar rooftop solar subsidy in Jaipur",
  totalTime: "P6W",
  supply: [
    { "@type": "HowToSupply", name: "JVVNL electricity bill (K number)" },
    { "@type": "HowToSupply", name: "Aadhaar card linked to mobile" },
    { "@type": "HowToSupply", name: "Bank passbook or cancelled cheque" },
    { "@type": "HowToSupply", name: "Photo of the roof" },
  ],
  step: STEPS.map(([name, text], i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name,
    text,
    url: abs(`/subsidy/#step-${i + 1}`),
  })),
};

const faqs = [
  { q: "How much is the PM Surya Ghar subsidy in Jaipur?", a: "₹30,000 for 1 kW, ₹60,000 for 2 kW and ₹78,000 (the maximum) for 3 kW or more. Housing societies get ₹18,000 per kW for common areas." },
  { q: "Is there an income limit for the solar subsidy?", a: "No. Any household with its own roof and a JVVNL connection in its name can apply." },
  { q: "When does the PM Surya Ghar scheme end?", a: "The scheme officially runs until 31 March 2027. An extension is being discussed but is not confirmed." },
];

export default function SubsidyPage() {
  return (
    <>
      <JsonLd data={[howTo, faqSchema(faqs)]} />
      <PageHero crumbs={[{ name: "Subsidy", path: "/subsidy/" }]} title="PM Surya Ghar subsidy in Jaipur">
        <p className="lead">
          Up to <b>₹78,000</b> back on your home rooftop solar, paid straight into your bank account. Here&apos;s how it works.
        </p>
      </PageHero>

      <section style={{ paddingTop: 48 }}>
        <div className="wrap two-col">
          <article className="prose">
            <h2 style={{ marginTop: 0 }}>How much subsidy will I get?</h2>
            <div className="table-wrap">
              <table>
                <thead><tr><th>System size</th><th className="num">Central subsidy</th><th>Good for a bill of</th></tr></thead>
                <tbody>
                  <tr><td>1 kW</td><td className="num"><b>₹30,000</b></td><td>about ₹1,500 / month</td></tr>
                  <tr><td>2 kW</td><td className="num"><b>₹60,000</b></td><td>₹2,000–2,500 / month</td></tr>
                  <tr><td>3 kW or more</td><td className="num"><b>₹78,000</b> (max)</td><td>₹3,000+ / month</td></tr>
                  <tr><td>Housing society (common areas)</td><td className="num">₹18,000 per kW</td><td>Lifts, pumps, common lights</td></tr>
                </tbody>
              </table>
            </div>

            <div className="note pink">
              <b>About the &quot;extra ₹17,000 from Rajasthan&quot;:</b> some websites say Rajasthan adds ₹17,000 for some
              families. We haven&apos;t seen an official order confirming it, so we don&apos;t promise it. We&apos;ll check if it applies to you during the site visit.
            </div>

            <h2>Who can apply?</h2>
            <ul className="checklist">
              <li>You own the house and have a roof with some sunlight</li>
              <li>The JVVNL connection (K number) is in your name</li>
              <li>You haven&apos;t taken a solar subsidy for this house before</li>
              <li>Installation is done by a registered vendor using Indian-made (DCR) panels</li>
            </ul>
            <p>There is <b>no income limit</b>. Any household can apply.</p>

            <h2>Documents you need</h2>
            <ul className="checklist">
              <li>Latest JVVNL electricity bill (with K number)</li>
              <li>Aadhaar card, with your mobile number linked</li>
              <li>Bank passbook or cancelled cheque</li>
              <li>A photo of your roof</li>
            </ul>

            <h2>Step by step</h2>
            <ol className="timeline">
              {STEPS.map(([t, d], i) => (
                <li key={t} id={`step-${i + 1}`}><b>{t}</b>{d}</li>
              ))}
            </ol>

            <div className="note">
              <b>Deadline:</b> the scheme officially runs until <b>31 March 2027</b>. An extension is being discussed,
              but nothing is confirmed. JVVNL steps take a few weeks, so don&apos;t leave it to March.
            </div>

            <h2>Watch out for</h2>
            <ul>
              <li><b>Applying on the portal is free.</b> Don&apos;t pay anyone a &quot;subsidy fee&quot;.</li>
              <li><b>Non-DCR panels don&apos;t get the subsidy.</b> Ask for the panel&apos;s DCR certificate.</li>
              <li><b>Check the vendor is registered</b> on the PM Surya Ghar portal before you pay.</li>
            </ul>
            <p className="small muted">
              This page is a simple guide, not an official government page. Rules can change, so check pmsuryaghar.gov.in for the latest.
            </p>
          </article>

          <aside className="side-card">
            <h3>Want us to handle it?</h3>
            <p className="muted small">We do the portal registration, JVVNL approval, installation and net meter. You just sign.</p>
            <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
              <a className="btn btn-sun btn-block" href="/#quote">Book free site visit</a>
              <a className="btn btn-wa btn-block" href={waLink("Hi, I want help with the PM Surya Ghar subsidy for my home in Jaipur.")} target="_blank" rel="noopener">Ask on WhatsApp</a>
            </div>
          </aside>
        </div>
      </section>

      <section className="cta-band" style={{ padding: "44px 0" }}>
        <div className="wrap">
          <div>
            <h2>Find out your exact subsidy and price</h2>
            <p>Free site visit anywhere in Jaipur. No obligation.</p>
          </div>
          <a className="btn btn-dark" href="/#quote">Book free site visit</a>
        </div>
      </section>
    </>
  );
}
