import PageHero from "@/components/PageHero";
import QuoteSection from "@/components/QuoteSection";
import JsonLd from "@/components/JsonLd";
import { BoltIcon, DocIcon, RupeeIcon, TrendIcon } from "@/components/icons";
import { waLink } from "@/lib/site";
import { abs, ORG_ID, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Commercial & Industrial Solar in Jaipur: Schools, Hospitals, Factories",
  description:
    "Rooftop solar for Jaipur shops, schools, hospitals, hotels and factories. 3–4 year payback, net metering up to 1 MW, tax benefits. Free energy audit.",
  path: "/business/",
});

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Commercial and industrial rooftop solar installation",
  serviceType: "Solar power plant installation",
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "City", name: "Jaipur" },
  url: abs("/business/"),
  audience: { "@type": "BusinessAudience", audienceType: "Schools, hospitals, hotels, shops, factories" },
};

const SEGMENTS = [
  "Schools & colleges", "Hospitals & clinics", "Hotels & restaurants", "Marriage gardens & banquets",
  "Showrooms & offices", "Cold storage & warehouses", "Factories in VKIA, Sitapura, Bagru, Jhotwara",
];

export default function BusinessPage() {
  return (
    <>
      <JsonLd data={service} />
      <PageHero crumbs={[{ name: "For Business", path: "/business/" }]} title="Solar for Jaipur businesses">
        <p className="lead">
          Commercial power in Jaipur costs ₹8–9 a unit. A rooftop plant makes it for much less and usually pays for itself in <b>3–4 years</b>.
        </p>
        <div className="hero-actions" style={{ marginTop: 22 }}>
          <a className="btn btn-sun" href="#quote">Get free energy audit</a>
          <a className="btn btn-line" href={waLink("Hi, I want a solar quote for my business in Jaipur.")} target="_blank" rel="noopener">WhatsApp your bill</a>
        </div>
      </PageHero>

      <section style={{ padding: "64px 0" }}>
        <div className="wrap">
          <div className="cards">
            <div className="card reveal">
              <div className="ic sun"><RupeeIcon /></div>
              <h2 className="h3-like">Bill drops 60–90%</h2>
              <p>Most businesses use power in the daytime, exactly when solar is producing.</p>
            </div>
            <div className="card reveal">
              <div className="ic green"><TrendIcon /></div>
              <h2 className="h3-like">3–4 year payback</h2>
              <p>Then 20+ years of almost free power. Panels carry a 25-year performance warranty.</p>
            </div>
            <div className="card reveal">
              <div className="ic pink"><DocIcon /></div>
              <h2 className="h3-like">Tax benefit</h2>
              <p>Solar plants qualify for accelerated depreciation. Ask your CA how much tax it saves you.</p>
            </div>
            <div className="card reveal">
              <div className="ic night"><BoltIcon /></div>
              <h2 className="h3-like">Net metering to 1 MW</h2>
              <p>JVVNL allows net metering for commercial and industrial users up to 1 MW.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="alt" style={{ padding: "64px 0" }}>
        <div className="wrap two-col">
          <div className="prose">
            <span className="eyebrow">Example numbers</span>
            <h2 style={{ marginTop: 0 }}>What a plant costs and saves</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Plant size</th><th>Monthly bill now</th><th className="num">Approx. cost</th><th className="num">Saves / month</th><th className="num">Payback</th></tr>
                </thead>
                <tbody>
                  <tr><td><b>25 kW</b></td><td>~₹30,000</td><td className="num">₹11–12 lakh</td><td className="num">~₹27,000</td><td className="num">~3.5 yrs</td></tr>
                  <tr><td><b>50 kW</b></td><td>~₹60,000</td><td className="num">₹22–23 lakh</td><td className="num">~₹54,000</td><td className="num">~3.5 yrs</td></tr>
                  <tr><td><b>100 kW</b></td><td>~₹1,20,000</td><td className="num">₹40–42 lakh</td><td className="num">~₹1,08,000</td><td className="num">~3 yrs</td></tr>
                </tbody>
              </table>
            </div>
            <p className="small muted">
              Estimates for an on-grid rooftop plant in Jaipur. Your real numbers depend on roof, load and tariff. We work them out from your last 12 bills.
            </p>

            <h2>Two ways to go solar</h2>
            <div className="cards two" style={{ marginTop: 14 }}>
              <div className="card">
                <h3>Buy the plant</h3>
                <p>You pay upfront (or through a bank loan) and keep 100% of the savings. Best return over 25 years.</p>
              </div>
              <div className="card">
                <h3>Zero investment (PPA)</h3>
                <p>For bigger plants: an investor installs it and you pay only per unit, at less than the JVVNL rate.</p>
              </div>
            </div>
          </div>
          <aside className="side-card">
            <h2 className="h3-like">We work with</h2>
            <ul className="checklist" style={{ margin: "12px 0 0" }}>
              {SEGMENTS.map(s => <li key={s}>{s}</li>)}
            </ul>
          </aside>
        </div>
      </section>

      <section id="quote">
        <div className="wrap">
          <QuoteSection variant="business" />
        </div>
      </section>
    </>
  );
}
