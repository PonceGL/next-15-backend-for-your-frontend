import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [new URL("https://flowbite.com/**")],
  },
};

export default nextConfig;
