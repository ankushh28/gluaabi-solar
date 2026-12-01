import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const PhoneIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

export const WhatsAppIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
  </svg>
);

export const CheckCircle = (p: P) => (
  <svg {...stroke} strokeWidth={2.4} {...p}>
    <circle cx="12" cy="12" r="10" strokeWidth={1.6} />
    <path d="M8 12.5l2.6 2.5L16 9.5" />
  </svg>
);

export const Check = (p: P) => (
  <svg {...stroke} strokeWidth={3} {...p}>
    <path d="M5 12l5 5L20 7" />
  </svg>
);

export const MenuIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const PinIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

export const HomeIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M3 10.5 12 3l9 7.5V21H3z" />
    <path d="M9 21v-6h6v6" />
  </svg>
);

export const BuildingIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <rect x="4" y="3" width="16" height="18" rx="1" />
    <path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1" />
  </svg>
);

export const ShopIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M3 9h18l-1.5-5h-15z" />
    <path d="M5 9v12h14V9" />
    <path d="M10 21v-6h4v6" />
  </svg>
);

export const FactoryIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M3 21V10l6 4V10l6 4V6h6v15z" />
  </svg>
);

export const RupeeIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3c6.7 0 6.7-10 0-10" />
  </svg>
);

export const TrendIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M3 17l6-6 4 4 8-8" />
    <path d="M14 7h7v7" />
  </svg>
);

export const DocIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="M8 7h8M8 11h8M8 15h5" />
  </svg>
);

export const BoltIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
  </svg>
);

export const MeterIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <circle cx="12" cy="10" r="3.5" />
    <path d="M12 10l1.8-1.8M9 17h6" />
  </svg>
);
