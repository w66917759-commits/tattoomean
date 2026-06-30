import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.tattoomean.com",
          },
        ],
        destination: "https://tattoomean.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
