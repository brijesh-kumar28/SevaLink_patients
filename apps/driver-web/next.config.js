/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  transpilePackages: [
    '@sevalink/ui',
    '@sevalink/api-client',
    '@sevalink/socket-client',
    '@sevalink/auth',
    '@sevalink/config',
    '@sevalink/map',
    '@sevalink/utils',
  ],
};

module.exports = nextConfig;



