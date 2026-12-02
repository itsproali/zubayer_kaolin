import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
  // Keep links to the old WordPress URLs working.
  async redirects() {
    const oldPosts = [
      "download-nasa-artemis-ii-images-easily",
      "waning-gibbous-moon-deepzoom",
      "quarter-moon-deep-zoom",
      "ttartisan-500mm-f6-3",
    ];
    return [
      ...oldPosts.map((slug) => ({ source: `/${slug}`, destination: `/blog/${slug}`, permanent: true })),
      { source: "/product/:slug", destination: "/shop/:slug", permanent: true },
      { source: "/gallery", destination: "/astro", permanent: true },
    ];
  },
  // Deep-zoom moon mosaics are tiled on the original server; proxy them so
  // OpenSeadragon can load them same-origin (no CORS headers upstream).
  async rewrites() {
    return [
      {
        source: "/deepzoom/:path*",
        destination: "https://zubuyerkaolin.com/wp-content/uploads/deepzoom/:path*",
      },
    ];
  },
};

export default nextConfig;
