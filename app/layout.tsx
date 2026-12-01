import type { Metadata, Viewport } from "next";
import { Mukta } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { abs, ORG_ID } from "@/lib/seo";
import { Header, MobileBar, RevealObserver, Topbar } from "@/components/Chrome";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";

const mukta = Mukta({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-mukta",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `Rooftop Solar in Jaipur | ${SITE.name}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Rooftop solar for Jaipur homes and businesses. Clear prices, PM Surya Ghar subsidy, free site visit and JVVNL net meter paperwork handled.",
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  formatDetection: { telephone: true },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: { siteName: SITE.name, locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image" },
  other: {
    "geo.region": "IN-RJ",
    "geo.placename": "Jaipur",
    "geo.position": "26.9124;75.7873",
    ICBM: "26.9124, 75.7873",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf8f3",
  width: "device-width",
  initialScale: 1,
};

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": ORG_ID,
  name: SITE.name,
  description: "Rooftop solar installation for homes and businesses in Jaipur.",
  url: abs("/"),
  logo: abs("/logo.svg"),
  image: abs("/opengraph-image"),
  telephone: SITE.phone,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 26.9124, longitude: 75.7873 },
  areaServed: { "@type": "City", name: "Jaipur" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "19:00",
  },
  knowsLanguage: ["en", "hi"],
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: abs("/"),
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={mukta.variable}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <JsonLd data={[business, website]} />
        <Topbar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <RevealObserver />
      </body>
    </html>
  );
}
