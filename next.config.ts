import type { NextConfig } from "next";
import { SITE_URL } from "./app/content";

const nextConfig: NextConfig = {
  experimental: {
    // a project's cover travels from its card to the top of its page
    viewTransition: true,
    // English and Arabic have a root layout each, so the 404 page needs a document of its own
    globalNotFound: true,
  },
  async redirects() {
    return [
      {
        // The first address of this site. Without this, search engines see two copies.
        // Only this exact host moves, so preview deployments keep working, and Google's
        // verification file stays reachable on it.
        source: "/:path((?!api/|_next/|google).*)",
        has: [{ type: "host", value: "my-portfolio-zeta-three-9gki3si54m.vercel.app" }],
        destination: `${SITE_URL}/:path`,
        permanent: true,
      },
    ];
  },
  // Client demo: a self-contained page in public/haya, served at a clean address.
  async rewrites() {
    return [{ source: "/haya", destination: "/haya/index.html" }];
  },
};

export default nextConfig;
