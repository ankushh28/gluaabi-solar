import type { Metadata } from "next";
import { SITE, telLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} uses the details you share in our enquiry forms.`,
  alternates: { canonical: "/privacy/" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <section style={{ paddingTop: 48 }}>
      <div className="wrap prose">
        <h1>Privacy policy</h1>
        <p className="muted">Last updated: 2 December 2026</p>
        <h2>What we collect</h2>
        <p>When you fill in a form, we collect your name, mobile number, area, property type, approximate bill and any note you write.</p>
        <h2>Why we collect it</h2>
        <p>Only to contact you about your solar enquiry, fix a site visit and send you a quote.</p>
        <h2>Who we share it with</h2>
        <p>We may share your details with our installation partner in Jaipur so they can do the site visit and installation. We never sell your details or share them for marketing.</p>
        <h2>How long we keep it</h2>
        <p>Up to 2 years, or less if you ask us to delete it.</p>
        <h2>Your choices</h2>
        <p>Call or WhatsApp us at <a href={telLink}>{SITE.phoneLabel}</a> to see, correct or delete your details.</p>
      </div>
    </section>
  );
}
