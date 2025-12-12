/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Disable image optimization if needed for game assets
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig

