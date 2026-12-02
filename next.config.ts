import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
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
