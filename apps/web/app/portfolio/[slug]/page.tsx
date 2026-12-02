import type { Metadata } from "next"
import { notFound } from "next/navigation"
import {
  getPortfolioItem,
  getPortfolioItemUrl,
  getPortfolioSlugs,
} from "@/lib/portfolio"
import { PortfolioItemPageClient } from "./portfolio-item-page.client"

type PortfolioItemPageProps = {
  params: Promise<{
    slug: string
  }>
}

export function generateStaticParams() {
  return getPortfolioSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PortfolioItemPageProps): Promise<Metadata> {
  const { slug } = await params
  const item = getPortfolioItem(slug)

  if (!item) {
    return {
      title: "Portfolio item not found | Ben Orozco",
    }
  }

  const canonicalUrl = getPortfolioItemUrl(slug)
  const image = item.images[0]
  const imageAlt = item.imageAlt ?? `${item.title} cover`

  return {
    title: `${item.title} | Ben Orozco`,
    description: item.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: item.title,
      description: item.description,
      siteName: "Ben Orozco",
      images: image
        ? [
            {
              url: image,
              alt: imageAlt,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.description,
      images: image ? [image] : undefined,
    },
  }
}

export default async function PortfolioItemPage({ params }: PortfolioItemPageProps) {
  const { slug } = await params
  const item = getPortfolioItem(slug)

  if (!item) {
    notFound()
  }

  return <PortfolioItemPageClient item={item} />
}
