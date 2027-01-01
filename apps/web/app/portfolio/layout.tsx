import type { Metadata } from "next"
import { LINKS } from "@workspace/data/shared/profile"

const PORTFOLIO_OG_IMAGE = {
  url: "/images/og/benoror-og.png",
  width: 1200,
  height: 630,
  alt: "Ben Orozco - Portfolio",
}

export const metadata: Metadata = {
  title: "Portfolio | Ben Orozco",
  description: "Selected projects, talks, and publications by Ben Orozco.",
  alternates: {
    canonical: LINKS.portfolio.url,
  },
  openGraph: {
    type: "website",
    url: LINKS.portfolio.url,
    title: "Portfolio | Ben Orozco",
    description: "Selected projects, talks, and publications by Ben Orozco.",
    siteName: "Ben Orozco",
    images: [PORTFOLIO_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio | Ben Orozco",
    description: "Selected projects, talks, and publications by Ben Orozco.",
    images: [PORTFOLIO_OG_IMAGE.url],
  },
}

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children
}
