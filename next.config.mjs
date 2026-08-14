/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Demo gallery/hero photography is served from Unsplash.
    // Swap for client-owned assets (or an S3 bucket) when re-skinning.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
