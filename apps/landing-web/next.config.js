const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@sevalink/ui', '@sevalink/config'],
  images: {
    remotePatterns: [],
    unoptimized: false,
  },
  webpack: (config) => {
    // Handle image imports from UI package
    config.module.rules.push({
      test: /\.(png|jpg|jpeg|gif|svg)$/i,
      include: [
        path.resolve(__dirname, '../../packages/ui/src/assets'),
      ],
      type: 'asset/resource',
    });
    return config;
  },
};

module.exports = nextConfig;
