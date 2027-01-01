import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Geist, Geist_Mono } from "next/font/google"
import PrintButton from '@/components/PrintButton';
import DownloadPDFButton from '@/components/DownloadPDFButton';
import DownloadMarkdownButton from '@/components/DownloadMarkdownButton';
import ThemeToggleButton from '@/components/ThemeToggleButton';
import { Providers } from "@/components/providers"
import { LINKS } from "@workspace/data/shared/profile";
import { ABOUT } from "@workspace/data/resume";

import "@workspace/ui/globals.css"

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const RESUME_OG_IMAGE = {
  url: "/images/og/resume-og.png",
  width: 1200,
  height: 630,
  alt: `${ABOUT.name} - Resume`,
}

const RESUME_DESCRIPTION = `Resume of ${ABOUT.name} - Hands-on Engineering Leader & Builder with 15+ years shipping software products and teams.`

export const metadata: Metadata = {
  metadataBase: new URL(LINKS.resume.url),
  title: `${ABOUT.name} - Resume`,
  description: RESUME_DESCRIPTION,
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": "/resume.md",
      "application/pdf": "/pdf/Ben%20Orozco%20-%20Resume.pdf",
    },
  },
  openGraph: {
    type: "profile",
    url: LINKS.resume.url,
    title: `${ABOUT.name} - Resume`,
    description: RESUME_DESCRIPTION,
    siteName: `${ABOUT.name} Resume`,
    images: [RESUME_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${ABOUT.name} - Resume`,
    description: RESUME_DESCRIPTION,
    images: [RESUME_OG_IMAGE.url],
  },
  other: {
    "darkreader-lock": "darkreader-lock",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fontSans.variable} ${fontMono.variable} font-sans antialiased`}
      >
        <Providers>
          {children}
          <div className="print:hidden fixed top-1 right-1 flex gap-2">
            <DownloadPDFButton />
            <PrintButton />
            <DownloadMarkdownButton />
            <ThemeToggleButton />
          </div>
        </Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
