import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    domains: ['api.vietqr.io'],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'unsafe',
          },
          {
            key: 'Cross-Origin-Embedder-Policy',
            value: 'unsafe',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
