import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 65, 70, 75, 85, 100],
    deviceSizes: [390, 640, 828, 1080, 1366, 1920, 2560],
    imageSizes: [96, 160, 256, 320, 480, 560, 720],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
