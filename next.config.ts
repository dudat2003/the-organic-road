import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      {
        source: "/",
        destination: "/home", //default route
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
