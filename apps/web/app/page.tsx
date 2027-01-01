import Navbar from "@/components/navbar"
import Hero from "@/components/home/hero"
import About from "@/components/home/about"
import FeedExcerpt from "@/components/home/feed-excerpt"
import Footer from "@/components/footer"
import { buildPersonJsonLd, serializeJsonLd } from "@/lib/json-ld"
import type { Metadata } from "next"

export const revalidate = 1800

const HOME_OG_IMAGE = {
  url: "/images/og/benoror-og.png",
  width: 1200,
  height: 630,
  alt: "Ben Orozco - Engineering Leader & Builder",
}

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
    title: "Ben Orozco | Engineering Leader & Builder",
    description: "Personal website of Ben Orozco - Engineering Leader, VP Engineering & CTO, and Founder",
    images: [HOME_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ben Orozco | Engineering Leader & Builder",
    description: "Personal website of Ben Orozco - Engineering Leader, VP Engineering & CTO, and Founder",
    images: [HOME_OG_IMAGE.url],
  },
}

export default function Home() {
  const personJsonLd = serializeJsonLd(buildPersonJsonLd())

  return (
    <main className="min-h-screen flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd }} />
      <Navbar home />
      <Hero />
      <About />
      <FeedExcerpt />
      <Footer />
    </main>
  )
}
