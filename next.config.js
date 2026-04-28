/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // Keep your static export setting
  images: {
    unoptimized: true, // Add this line to disable Image Optimization API
  },
};

module.exports = nextConfig;