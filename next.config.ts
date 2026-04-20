import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "campers-api.goit.study",
      },
      {
        protocol: "https",
        hostname: "ac.goit.global",
      },
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
