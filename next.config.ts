import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // SSG ONLY — fully static export, no server at runtime.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: false,
    // remotePatterns: none required now. Keep the array so domains can be
    // added when client photo URLs arrive.
    remotePatterns: [],
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
