import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // "standalone" produces a small server bundle for the Dockerfile.
  output: "standalone",
};

export default nextConfig;
