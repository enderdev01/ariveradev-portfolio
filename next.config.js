/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The site is exported to static files (`next export`), so there is no image
  // server: scripts/build-images.mjs writes every size listed here to out/_img.
  images:
    process.env.NODE_ENV === 'production'
      ? {
          loader: 'custom',
          loaderFile: './src/lib/imageLoader.js',
          deviceSizes: [640, 828, 1200, 1920],
          imageSizes: [96, 160, 256, 384],
        }
      : { unoptimized: true },
}

module.exports = nextConfig
