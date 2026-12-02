import { detectFeedPlatform, PLATFORM_LABELS, type FeedPlatform } from "./platform.ts"

type FilterableFeedItem = {
  sourceId: string
  sourceName: string
  sourceUrl: string
  link: string
  alsoSharedTo?: Array<{ sourceId: string; sourceName: string; link: string }>
}

export type FeedSourceOption = { platform: FeedPlatform; label: string; count: number }

/** Every platform an item is available on: its own source plus any "Also on" twins. */
export function getItemPlatforms(item: FilterableFeedItem): FeedPlatform[] {
  const platforms = new Set<FeedPlatform>([
    detectFeedPlatform({
      sourceId: item.sourceId,
      sourceName: item.sourceName,
      url: item.link,
      sourceUrl: item.sourceUrl,
    }),
  ])
  for (const shared of item.alsoSharedTo ?? []) {
    platforms.add(detectFeedPlatform({ sourceId: shared.sourceId, sourceName: shared.sourceName, url: shared.link }))
  }
  return [...platforms]
}

export function getFeedSourceOptions(items: FilterableFeedItem[]): FeedSourceOption[] {
  const counts = new Map<FeedPlatform, number>()
  for (const item of items) {
    for (const platform of getItemPlatforms(item)) {
      counts.set(platform, (counts.get(platform) ?? 0) + 1)
    }
  }
  return [...counts.entries()]
    .map(([platform, count]) => ({ platform, label: PLATFORM_LABELS[platform], count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
}

export function isFeedPlatform(value: string | undefined, options: FeedSourceOption[]): value is FeedPlatform {
  return options.some((option) => option.platform === value)
}

export function filterFeedItemsByPlatform<T extends FilterableFeedItem>(items: T[], platform: FeedPlatform | null): T[] {
  if (!platform) return items
  return items.filter((item) => getItemPlatforms(item).includes(platform))
}
