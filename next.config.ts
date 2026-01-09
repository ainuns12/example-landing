import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.audyno.com',
        port: '',
        pathname: '/ads-landing/**',
      },
    ],
    minimumCacheTTL: 2678400, // 31 days
    formats: ['image/webp', 'image/avif'],
  },
};

export default nextConfig;
