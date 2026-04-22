import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // Legacy .html pages
      {
        source: "/onboarding-a-new-hiring-platform.html",
        destination: "/work/onboarding-a-new-hiring-platform",
        permanent: true,
      },
      {
        source: "/consolidating-ciscos-benefits-experience.html",
        destination: "/work/consolidating-ciscos-benefits-experience",
        permanent: true,
      },
      {
        source: "/presentation-design.html",
        destination: "/presentation-design",
        permanent: true,
      },
      // Top-level slugs moved under /work/
      {
        source: "/onboarding-a-new-hiring-platform",
        destination: "/work/onboarding-a-new-hiring-platform",
        permanent: true,
      },
      {
        source: "/consolidating-ciscos-benefits-experience",
        destination: "/work/consolidating-ciscos-benefits-experience",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
