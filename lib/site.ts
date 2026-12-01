/* =========================================================
   SITE SETTINGS: change these in one place
   ========================================================= */
export const SITE = {
  name: "Gulaabi Solar",
  tagline: "Rooftop solar · Jaipur",
  // Live address. Change this when you buy your own domain (e.g. https://www.gulaabisolar.in)
  url: "https://gulaabi-solar.netlify.app",
  phone: "+919414767321",
  phoneLabel: "+91 94147 67321",
  whatsapp: "919414767321",
  // Paste your Google Apps Script web-app URL here (see google-sheet-setup.md).
  // Leave empty and enquiries go to WhatsApp instead.

  // AKfycbwAatjKE8qy0w0dOwikhFckDuk4jKF41kXLVEMU0VrQmHQAu5-dxVHSC2HSvJXK5-Ai
  sheetUrl: "https://script.google.com/macros/s/AKfycbwAatjKE8qy0w0dOwikhFckDuk4jKF41kXLVEMU0VrQmHQAu5-dxVHSC2HSvJXK5-Ai/exec",
  schemeEnds: "2027-03-31",
  hours: "Mon–Sat, 9 am – 7 pm",
  defaultWa: "Hi, I want to know about rooftop solar for my place in Jaipur.",
};

export const waLink = (msg: string = SITE.defaultWa) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

export const telLink = `tel:${SITE.phone}`;

export const AREAS = [
  "Mansarovar", "Vaishali Nagar", "Malviya Nagar", "Jagatpura",
  "Pratap Nagar", "Sanganer", "Jhotwara", "Vidhyadhar Nagar",
  "C-Scheme", "Raja Park", "Tonk Road", "Ajmer Road",
  "Sitapura", "VKIA", "Muhana", "Bagru",
  "Shyam Nagar", "Sodala", "Durgapura", "Nirman Nagar",
];

/* Calculator assumptions (Jaipur, Dec 2026). Tweak if prices change. */
export const CALC = {
  unitsPerKwMonth: 135, // 1 kW in Jaipur ≈ 4.5 units/day
  panelWatt: 550,
  home: {
    tariff: 7, // ₹ saved per unit
    billPerUnit: 8, // avg bill ÷ units (incl. fixed charges, duty)
    min: 500, max: 15000, step: 100, start: 3000,
    chips: [1500, 3000, 5000, 8000],
    costPerKw: (kw: number) => (kw <= 1 ? 65000 : kw <= 2 ? 62000 : kw <= 3 ? 60000 : kw <= 5 ? 57000 : 53000),
    subsidy: (kw: number) => (kw >= 3 ? 78000 : kw * 30000),
    size: (raw: number) => Math.min(10, Math.max(1, Math.round(raw))),
  },
  business: {
    tariff: 8.5,
    billPerUnit: 9,
    min: 10000, max: 300000, step: 5000, start: 50000,
    chips: [25000, 50000, 100000, 200000],
    costPerKw: (kw: number) => (kw <= 50 ? 45000 : kw <= 200 ? 40000 : 36000),
    subsidy: (_kw: number) => 0,
    size: (raw: number) => Math.min(1000, Math.max(5, Math.round(raw / 5) * 5)),
  },
} as const;

export type CalcMode = "home" | "business";

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
export const lakh = (n: number) => {
  if (n >= 1e7) return "₹" + (n / 1e7).toFixed(2).replace(/\.?0+$/, "") + " crore";
  if (n >= 1e5) return "₹" + (n / 1e5).toFixed(2).replace(/\.?0+$/, "") + " lakh";
  return inr(n);
};
