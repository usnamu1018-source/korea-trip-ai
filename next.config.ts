import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // @ts-ignore
    appDir: false, // ✅ App Router 완전히 끄기
  },
};

export default nextConfig;
