import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name}: Rooftop Solar in Jaipur`,
    short_name: SITE.name,
    description: "Rooftop solar for Jaipur homes and businesses.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf8f3",
    theme_color: "#c9566a",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
