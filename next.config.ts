import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site lives under a locale prefix; Italian is the default. These old
  // or bare URLs redirect permanently (308) so links to them keep their value.
  async redirects() {
    return [
      { source: "/", destination: "/it", permanent: true },
      { source: "/menu", destination: "/it/menu", permanent: true },
      { source: "/staff", destination: "/it/staff", permanent: true },
      { source: "/contact", destination: "/it/contact", permanent: true },
    ];
  },
};

export default nextConfig;
