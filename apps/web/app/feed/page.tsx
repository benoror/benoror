import type { Metadata } from "next"
import { getAggregatedFeed } from "@/lib/feed"
import { filterFeedItemsByPlatform, getFeedSourceOptions, isFeedPlatform } from "@/lib/feed/filter"
import { FeedPageClient } from "./feed-page.client"

export const metadata: Metadata = {
  title: "Feed | Ben Orozco",
  description: "Aggregated personal feed from blog posts, social updates, podcasts, and gists.",
  alternates: {
    canonical: "/feed",
    types: {
      "application/rss+xml": [
        { url: "/feed.rss", title: "RSS Feed" },
        { url: "/feed.xml", title: "RSS Feed (XML)" },
      ],
    },
  },
  openGraph: {
    url: "/feed",
    title: "Feed | Ben Orozco",
    description: "Aggregated personal feed from blog posts, social updates, podcasts, and gists.",
  },
  twitter: {
    card: "summary",
    title: "Feed | Ben Orozco",
    description: "Aggregated personal feed from blog posts, social updates, podcasts, and gists.",
  },
}

export const revalidate = 1800

const ITEMS_PER_PAGE = 10

type FeedPageProps = {
  searchParams?: Promise<{
    page?: string
    source?: string
  }>
}

const toPositiveInt = (value: string | undefined): number | null => {
  if (!value) return null
  const parsed = Number.parseInt(value, 10)
  if (!Number.isFinite(parsed) || parsed < 1) return null
  return parsed
}

export default async function FeedPage({ searchParams }: FeedPageProps) {
  const feed = await getAggregatedFeed()
  const resolvedSearchParams = await searchParams
  const requestedPage = toPositiveInt(resolvedSearchParams?.page) ?? 1
  const sourceOptions = getFeedSourceOptions(feed.items)
  const requestedSource = resolvedSearchParams?.source
  const activeSource = isFeedPlatform(requestedSource, sourceOptions) ? requestedSource : null
  const filteredItems = filterFeedItemsByPlatform(feed.items, activeSource)
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE))
  const currentPage = Math.min(requestedPage, totalPages)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE

  return (
    <FeedPageClient
      feed={{
        ...feed,
        items: filteredItems.slice(startIndex, endIndex),
      }}
      pagination={{
        currentPage,
        totalPages,
        itemsPerPage: ITEMS_PER_PAGE,
        totalItems: filteredItems.length,
      }}
      sourceFilter={{ options: sourceOptions, active: activeSource, totalItems: feed.items.length }}
    />
  )
}
