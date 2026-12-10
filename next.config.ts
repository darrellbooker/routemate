import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // "standalone" produces a small server bundle for the Dockerfile.
  output: "standalone",
  experimental: {
    serverActions: {
      // Codespaces and VS Code port forwarding send a different origin than
      // the browser address. Trust them so forms (Server Actions) work.
      allowedOrigins: ["localhost:3000", "localhost:3001", "*.app.github.dev"],
    },
  },
};

export default nextConfig;
