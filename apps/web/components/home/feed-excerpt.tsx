import { getAggregatedFeed } from "@/lib/feed"
import FeedExcerptClient, { type FeedExcerptItem } from "./feed-excerpt-client"

const logDate = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit", month: "short", year: "numeric", timeZone: "UTC",
})

export default async function FeedExcerpt() {
  const feed = await getAggregatedFeed()
  const sourceById = new Map(feed.sources.map((source) => [source.id, source]))
  const items: FeedExcerptItem[] = feed.items.slice(0, 8).map((item) => {
    const source = sourceById.get(item.sourceId)

    return {
      id: item.id,
      title: item.title,
      publishedAt: item.publishedAt,
      dateLabel: logDate.format(new Date(item.publishedAt)),
      link: item.link,
      sourceId: item.sourceId,
      sourceName: item.sourceName,
      sourceUrl: source?.siteUrl ?? item.sourceUrl,
      sourceRssUrl: source?.rssUrl,
      alsoSharedTo: item.alsoSharedTo,
      featured: item.featured,
    }
  })

  return <FeedExcerptClient items={items} />
}
