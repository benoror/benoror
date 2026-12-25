import type { AggregatedFeed } from "../feed"

type ResolveHref = (url: string) => string | undefined

// Preserve canonical addresses for ranking/merging. Only map the links that
// leave the aggregator, including the alternate links in curated social data.
export function feedLinks(feed: AggregatedFeed, resolve: ResolveHref): AggregatedFeed {
  return {
    ...feed,
    items: feed.items.flatMap((item) => {
      const link = resolve(item.link)
      const sourceUrl = resolve(item.sourceUrl)
      if (!link || !sourceUrl) return []
      const alsoSharedTo = item.alsoSharedTo?.flatMap((share) => {
        const href = resolve(share.link)
        return href ? [{ ...share, link: href }] : []
      })
      return [{ ...item, link, sourceUrl, alsoSharedTo }]
    }),
    sources: feed.sources.flatMap((source) => {
      const siteUrl = resolve(source.siteUrl)
      if (!siteUrl) return []
      return [{ ...source, siteUrl, rssUrl: source.rssUrl && resolve(source.rssUrl) }]
    }),
  }
}

// RSS HTML has already passed through the feed's sanitizer. Only touch anchor
// href values, not text, samples of code, images or other embedded media.
export function feedHtmlLinks(html: string, resolve: ResolveHref): string {
  return html.replace(/(<a\b[^>]*?)\s+href\s*=\s*(["'])(.*?)\2/gi, (match, tag, quote, url) => {
    const href = resolve(url)
    if (href === url) return match
    if (!href) return tag
    return `${tag} href="${href.replaceAll('"', "&quot;")}"`
  })
}
