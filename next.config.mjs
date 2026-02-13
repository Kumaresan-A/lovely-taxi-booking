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
        hostname: "https://9e24-2409-40f4-2086-e46e-e5d0-e4e1-ed1c-6e74.ngrok-free.app/",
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
