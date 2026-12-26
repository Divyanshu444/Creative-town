import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  turbopack: { root: process.cwd() },
  images: {
    deviceSizes: [480, 640, 828, 1080, 1280, 1600, 1920, 2400],
    qualities: [78, 88],
  },
}

export default nextConfig
