"use client"

import { motion } from "framer-motion"
import { Pin, Rss } from "lucide-react"
import { LINKS } from "@workspace/data/shared/profile"
import ExternalLink from "@/components/ui/external-link"
import { PlatformIcon } from "@/components/ui/platform-icon"
import { useAppTheme } from "@/hooks/use-app-theme"
import { detectFeedPlatform, getFeedPlatformDescriptor } from "@/lib/feed/platform"
import { getClasses } from "./feed-excerpt.theme"

export type FeedExcerptItem = {
  id: string
  title: string
  link: string
  sourceId: string
  sourceName: string
  sourceUrl: string
  sourceRssUrl?: string
  alsoSharedTo?: Array<{
    sourceId: string
    sourceName: string
    link: string
  }>
  featured?: boolean
}

export default function FeedExcerptClient({ items }: { items: FeedExcerptItem[] }) {
  const { themeKind } = useAppTheme()
  const classes = getClasses(themeKind)

  return (
    <section id="feed-excerpt" className="pb-20 md:pb-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className={`max-w-4xl mx-auto space-y-6 ${classes.panel}`}
        >
          <h2 className={`text-3xl md:text-4xl font-bold tracking-tighter text-center ${classes.heading}`}>
            Recent Activity
          </h2>

          {items.length === 0 ? (
            <p className={`text-center ${classes.body}`}>No feed items available right now.</p>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => {
                const canonicalPlatform = detectFeedPlatform({
                  sourceId: item.sourceId,
                  sourceName: item.sourceName,
                  url: item.link,
                  sourceUrl: item.sourceUrl,
                })

                return (
                  <li key={item.id} className={`pt-3 first:pt-0 border-t first:border-t-0 ${classes.separator}`}>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-medium underline-offset-4 hover:underline ${classes.body} ${classes.linkHover}`}
                    >
                      {item.title}
                    </a>
                    <div className={`text-sm mt-1 flex flex-wrap items-center gap-2 ${classes.source}`}>
                      <ExternalLink
                        href={item.sourceUrl}
                        target="_blank"
                        className={`transition-colors hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 ${classes.linkHover} ${classes.linkFocus}`}
                      >
                        <PlatformIcon platform={canonicalPlatform} size={18} />
                        {item.sourceName}
                      </ExternalLink>
                      {item.sourceRssUrl ? (
                        <a
                          href={item.sourceRssUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open RSS feed for ${item.sourceName}`}
                          className={`inline-flex items-center transition-colors focus-visible:outline-none focus-visible:ring-2 ${classes.linkHover} ${classes.linkFocus}`}
                        >
                          <Rss className="h-4 w-4" />
                        </a>
                      ) : null}
                      {item.featured ? (
                        <span className="inline-flex items-center gap-1 text-xs opacity-80" title="Featured">
                          <Pin className="h-3 w-3" aria-hidden="true" />
                          Featured
                        </span>
                      ) : null}
                      {item.alsoSharedTo && item.alsoSharedTo.length > 0 ? (
                        <span className="ml-auto inline-flex flex-wrap items-center justify-end gap-0.5 text-xs">
                          <span className="mr-1">Also on:</span>
                          {item.alsoSharedTo.map((shared, index) => {
                            const { platform, label } = getFeedPlatformDescriptor({
                              sourceId: shared.sourceId,
                              sourceName: shared.sourceName,
                              url: shared.link,
                            })

                            return (
                              <a
                                key={`${item.id}-${shared.sourceId}-${index}`}
                                href={shared.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View this item on ${label}`}
                                title={label}
                                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-current/10 focus-visible:outline-none focus-visible:ring-2 ${classes.linkHover} ${classes.linkFocus}`}
                              >
                                <PlatformIcon platform={platform} size={18} />
                              </a>
                            )
                          })}
                        </span>
                      ) : null}
                    </div>
                  </li>
                )
              })}
            </ul>
          )}

          <div className="pt-2 text-center">
            <a
              href={LINKS.feed_page.url}
              className={`text-sm underline underline-offset-4 ${classes.linkHover} ${classes.body}`}
            >
              View All
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
