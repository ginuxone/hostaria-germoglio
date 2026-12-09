import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old Italian URLs from before the site had a locale prefix redirect
  // permanently (308) so links to them keep their value. "/" picks the
  // visitor's language instead: see proxy.ts.
  async redirects() {
    return [
      { source: "/menu", destination: "/it/menu", permanent: true },
      { source: "/staff", destination: "/it/staff", permanent: true },
      { source: "/contact", destination: "/it/contact", permanent: true },
    ];
  },
};

export default nextConfig;
