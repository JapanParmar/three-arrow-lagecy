import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
  serverExternalPackages: ["pg", "mysql2"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
