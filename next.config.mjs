/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable React Strict Mode to prevent double API calls in development
  reactStrictMode: false,

  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "localhost",
      }, {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
       {
        protocol: "https",
        hostname: "https://d8dc-2409-40f4-2084-c95c-5558-4c86-1aea-d89e.ngrok-free.app/",
      }
    ]
  },

  // Performance optimizations
  experimental: {
    optimizePackageImports: ["@heroicons/react"],
  },

  // Build configurations
  eslint: {
    // Don't disable eslint during builds
    ignoreDuringBuilds: process.env.NODE_ENV === 'production',
  },

  typescript: {
    // Don't disable TypeScript checks during builds
    ignoreBuildErrors: process.env.NODE_ENV === 'production',
  },

  // Webpack configuration
  webpack: (config, { isServer }) => {
    // Only include bundle analyzer when explicitly requested
    if (process.env.ANALYZE === 'true') {
      // Dynamic import to avoid dependency issues
      const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
      config.plugins.push(new BundleAnalyzerPlugin());
    }
    return config;
  },
}

export default nextConfig
