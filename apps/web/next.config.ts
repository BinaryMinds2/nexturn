import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  transpilePackages: ["@nexturn/config"],
};

export default nextConfig;
