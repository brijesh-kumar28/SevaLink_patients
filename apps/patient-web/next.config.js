/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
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



