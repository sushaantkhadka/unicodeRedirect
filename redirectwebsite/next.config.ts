import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        destination: 'https://yantralibrary.com/:path*',
        permanent: true, // This issues a 301 redirect
      },
    ]
  },
};

export default nextConfig;
