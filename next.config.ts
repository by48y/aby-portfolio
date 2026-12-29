import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/about", destination: "/tentang", permanent: true },
      { source: "/portfolio", destination: "/karya", permanent: true },
      { source: "/portfolio/:id", destination: "/karya", permanent: true },
      { source: "/cara-kerja", destination: "/tentang#keahlian", permanent: true },
      { source: "/contact", destination: "/kontak", permanent: true },
    ];
  },
};

export default nextConfig;
