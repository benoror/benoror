import { resolveSites } from "@workspace/utils/sites";
import { buildWebRedirects } from "./lib/redirects.js";

const sites = resolveSites("web", process.env);

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { NEXT_PUBLIC_SITE_ROUTING: JSON.stringify(sites) },
  transpilePackages: ["@workspace/ui"],
  async redirects() {
    return buildWebRedirects(sites);
  },
  outputFileTracingIncludes: {
    "/api/chat": ["../../packages/data/src/web/chatbot/**/*"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        port: "",
        pathname: "/benoror/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "user-images.githubusercontent.com",
        port: "",
        pathname: "/**",
        search: "",
      },
      {
        protocol: "https",
        hostname: "d3t3ozftmdmh3i.cloudfront.net",
        port: "",
        pathname: "/**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
