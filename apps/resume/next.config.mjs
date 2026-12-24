import { resolveSites } from "@workspace/utils/sites"

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { NEXT_PUBLIC_SITE_ROUTING: JSON.stringify(resolveSites("resume", process.env)) },
  transpilePackages: ["@workspace/ui", "@workspace/data", "@workspace/utils"],
  async redirects() {
    const moves = [
      ["/Ben Orozco - Resume.pdf", "/pdf/Ben Orozco - Resume.pdf"],
      ["/Ben%20Orozco%20-%20Resume.pdf", "/pdf/Ben%20Orozco%20-%20Resume.pdf"],
      ["/Ben Orozco - Cover Letter.pdf", "/pdf/Ben Orozco - Cover Letter.pdf"],
      ["/Ben%20Orozco%20-%20Cover%20Letter.pdf", "/pdf/Ben%20Orozco%20-%20Cover%20Letter.pdf"],
    ]
    return moves.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }))
  },
}

export default nextConfig
