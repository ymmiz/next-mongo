/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/stock',
  assetPrefix: '/stock/',
  experimental: {
    instrumentationHook: true,
  },
};

export default nextConfig;
