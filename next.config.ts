import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/onboarding-a-new-hiring-platform.html",
        destination: "/onboarding-a-new-hiring-platform",
        permanent: true,
      },
      {
        source: "/consolidating-ciscos-benefits-experience.html",
        destination: "/consolidating-ciscos-benefits-experience",
        permanent: true,
      },
      {
        source: "/presentation-design.html",
        destination: "/presentation-design",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
