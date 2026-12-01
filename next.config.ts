import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully client-side app: export static files served by Cloudflare Workers static assets.
  output: "export",
};

export default nextConfig;
