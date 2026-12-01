import type { ComponentType, ReactNode } from "react";
import { MeterIcon } from "@/components/icons";

/* =========================================================
   BLOG POSTS
   To add an article: copy the object below, change the slug,
   text and dates, and write the article inside `Body`.
   Newest first. The sitemap, blog list and footer update automatically.
   ========================================================= */

export type Post = {
  slug: string;
  title: string;
  /** Short label used in the footer */
  short: string;
  description: string;
  tag: string;
  published: string; // YYYY-MM-DD
  updated: string; // YYYY-MM-DD
  readMins: number;
  thumb: { bg: string; color: string; Icon: ComponentType<{ width?: number; height?: number; stroke?: string; strokeWidth?: number }> };
  Body: () => ReactNode;
};

export const POSTS: Post[] = [
  {
    slug: "jvvnl-net-metering-jaipur",
    title: "JVVNL net metering in Jaipur: 6 simple steps",
    short: "JVVNL net metering steps",
    description: "How to get a JVVNL net meter for rooftop solar in Jaipur: steps, meter cost, documents and how long it takes.",
    tag: "Net metering",
    published: "2026-12-02",
    updated: "2026-12-02",
    readMins: 4,
    thumb: { bg: "var(--sun-soft)", color: "#b06d00", Icon: MeterIcon },
    Body: () => (
      <>
        <p>
          <b>Net metering</b> means JVVNL replaces your old meter with a two-way meter. In the daytime, extra solar
          units go to the grid. At night you take units back. You only pay for the difference.
        </p>
        <p>Without a net meter, solar on an on-grid system can&apos;t be connected legally, and you can&apos;t get the PM Surya Ghar subsidy.</p>

        <h2>The 6 steps</h2>
        <ol className="timeline">
          <li><b>Apply online</b>On the PM Surya Ghar portal (for homes) or the JVVNL portal, using your K number.</li>
          <li><b>Feasibility check</b>JVVNL checks that your transformer and connection can take solar. Usually 1–3 weeks.</li>
          <li><b>Install the system</b>Only after feasibility is approved. Use a JVVNL-empanelled vendor.</li>
          <li><b>Submit work-completion report</b>Your vendor uploads photos, panel serial numbers and the inverter details.</li>
          <li><b>Inspection and meter</b>A JVVNL engineer visits, checks earthing and safety, and installs the net meter.</li>
          <li><b>Go live</b>The system is commissioned. Your next bill shows units imported and exported.</li>
        </ol>

        <h2>How much does the net meter cost?</h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Connection</th><th className="num">Approx. meter cost</th></tr></thead>
            <tbody>
              <tr><td>Single phase</td><td className="num">₹4,500 – ₹6,500</td></tr>
              <tr><td>Three phase</td><td className="num">₹7,500 – ₹10,500</td></tr>
            </tbody>
          </table>
        </div>
        <p>This is paid to JVVNL and is separate from the solar system price.</p>

        <div className="note">
          <b>Tip:</b> most delays come from a mismatch between the name on the electricity bill and the Aadhaar
          card. Fix that first.
        </div>

        <h2>How long does it take?</h2>
        <p>Usually <b>3–6 weeks</b> from application to a live net meter. It can take longer around March, when many applications come in.</p>

        <h2>Do I need to do this myself?</h2>
        <p>No. We handle all six steps as part of the installation. You only need to sign the forms and be home for the JVVNL inspection.</p>
      </>
    ),
  },
];

export const getPost = (slug: string) => POSTS.find(p => p.slug === slug);
