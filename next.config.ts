import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Cap generated widths: nothing on the page displays wider than
    // ~1200px, so stop the optimizer serving 3840px variants to phones.
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        // Public images/icons: cache a day, serve stale while revalidating.
        // Not immutable: filenames are not hashed, so replacements must
        // still propagate. /_next/static is already immutable via Next.
        source: "/:path*.(jpg|jpeg|png|webp|avif|svg|ico)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/cv/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
