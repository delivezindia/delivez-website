import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The browser scripts in public/js must run exactly once per page load.
  reactStrictMode: false,
  // Page URLs end with a slash (for example /careers/), as on www.delivez.com.
  trailingSlash: true,
};

export default nextConfig;
