import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Client demo: a self-contained page in public/haya, served at a clean address.
  async rewrites() {
    return [{ source: "/haya", destination: "/haya/index.html" }];
  },
};

export default nextConfig;
