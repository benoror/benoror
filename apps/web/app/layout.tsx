import ChatbotUI from "@/components/chatbot/chatbot-ui"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Geist, Geist_Mono, Orbitron } from "next/font/google"

import "@workspace/ui/globals.css"
import { Providers } from "@/components/providers"
import { themeBootstrapScript } from "@/lib/theme-default-policy"
import { LINKS } from "@workspace/data/shared/profile"

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const display = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "optional",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const DEFAULT_OG_IMAGE = {
  url: "/images/og/benoror-og.png",
  width: 1200,
  height: 630,
  alt: "Ben Orozco - Engineering Leader & Builder",
}

export const metadata: Metadata = {
  metadataBase: new URL(LINKS.website.url),
  title: "Ben Orozco | Engineering Leader & Builder",
  description: "Personal website of Ben Orozco - Engineering Leader, VP Engineering & CTO, and Founder",
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [
        { url: "/feed.rss", title: "RSS Feed" },
        { url: "/feed.xml", title: "RSS Feed (XML)" },
      ],
    },
  },
  openGraph: {
    type: "website",
    url: LINKS.website.url,
    title: "Ben Orozco | Engineering Leader & Builder",
    description: "Personal website of Ben Orozco - Engineering Leader, VP Engineering & CTO, and Founder",
    siteName: "Ben Orozco",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ben Orozco | Engineering Leader & Builder",
    description: "Personal website of Ben Orozco - Engineering Leader, VP Engineering & CTO, and Founder",
    images: [DEFAULT_OG_IMAGE.url],
  },
  other: {
    // Dark Reader's injected backgrounds hide the outrun canvas, which sits at -z-10.
    "darkreader-lock": "darkreader-lock",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fontSans.variable} ${fontMono.variable} ${display.variable} font-sans antialiased`}
      >
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
        <Providers>
          <ChatbotUI>{children}</ChatbotUI>
        </Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
