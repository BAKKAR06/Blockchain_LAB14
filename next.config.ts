import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Blockchain_LAB14",
  assetPrefix: "/Blockchain_LAB14/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;