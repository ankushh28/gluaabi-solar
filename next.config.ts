import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Builds plain HTML files into /out, so the site can be hosted anywhere
  // (Netlify Drop, Cloudflare Pages, any static host) and is fully crawlable.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
