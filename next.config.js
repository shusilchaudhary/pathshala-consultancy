/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  distDir: 'dist',
  compress: true, // Enables Gzip/Brotli compression of HTML/CSS/JS
  swcMinify: true, // Guarantees the Rust-based SWC compiler minifies code for speed
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  images: {
    // Required for static export - Image Optimization API unavailable. Mitigate LCP by:
    // - Using preload in page metadata, priority + fetchPriority on hero images
    // - Pre-optimized WebP/compressed assets in /public
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
    ],
  },
  trailingSlash: true,
};

module.exports = nextConfig;
