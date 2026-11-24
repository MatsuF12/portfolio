import type { NextConfig } from 'next';
import { buildSecurityHeaders } from '@/config/securityHeaders';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [390, 640, 828, 1080, 1200, 1440],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [50, 66, 68, 70, 75],
    minimumCacheTTL: 31_536_000,
  },
  turbopack: {
    rules: {
      '*.css': {
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async headers() {
    const dev = process.env.NODE_ENV === 'development';
    return [
      {
        source: '/:path*',
        headers: [...buildSecurityHeaders(dev)],
      },
    ];
  },
};

export default nextConfig;
