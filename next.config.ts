import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project so a stray parent lockfile
  // doesn't get inferred as the root.
  turbopack: {
    root: __dirname,
  },
  // Keep the dev overlay out of captured screenshots.
  devIndicators: false,
};

export default nextConfig;
