import { ImageResponse } from "next/og";

/* The preview image shown when the site is shared on WhatsApp, Facebook, X, etc. */
export const dynamic = "force-static";
export const alt = "Gulaabi Solar: rooftop solar in Jaipur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          background: "#fbf8f3", padding: 72, fontFamily: "sans-serif", color: "#1f1c18",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, background: "#c9566a", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 34, height: 34, borderRadius: 999, background: "#f5a524" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 40, fontWeight: 800 }}>Gulaabi Solar</div>
            <div style={{ fontSize: 22, color: "#7a7268", letterSpacing: 2 }}>ROOFTOP SOLAR · JAIPUR</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>Your roof can pay your</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, color: "#c9566a" }}>bijli bill.</div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {["Free site visit", "PM Surya Ghar subsidy", "JVVNL net meter handled"].map(t => (
            <div key={t} style={{ display: "flex", padding: "12px 24px", borderRadius: 999, background: "#f5a524", color: "#2a1d05", fontSize: 26, fontWeight: 700 }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
