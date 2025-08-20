import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("https://flowbite.com/**"),
      new URL("https://flowbite.s3.amazonaws.com/**"),
      new URL("https://rickandmortyapi.com/**"),
    ],
  },
};

export default nextConfig;
