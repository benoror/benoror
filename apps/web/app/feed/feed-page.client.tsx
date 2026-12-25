"use client"

import { navigationHref } from "@workspace/data/shared/navigation"
import Link from "next/link"
import { Check, ChevronDown, Pin, Rss, Video } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import OutrunGrid from "@/components/outrun-hero-background"
import ExternalLink from "@/components/ui/external-link"
import FeedItemBody from "@/components/feed/feed-item-body"
import { PlatformIcon } from "@/components/ui/platform-icon"
import { LINKS } from "@workspace/data/shared/profile"
import { useAppTheme } from "@/hooks/use-app-theme"
import type { AggregatedFeed, AggregatedFeedItem } from "@/lib/feed"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"
import { detectFeedPlatform, getFeedPlatformLabel, type FeedPlatform } from "@/lib/feed/platform"
import type { FeedSourceOption } from "@/lib/feed/filter"
import { getFilterTextClasses, getFilterTriggerClass } from "@/lib/theme/filter-chip"
import { getClasses } from "./feed-page.theme"
import stage from "@/components/section-stage.module.css"

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
})

function FeedItemCard({
  item,
  sourceUrl,
  sourceRssUrl,
  classes,
}: {
  item: AggregatedFeedItem
  sourceUrl: string
  sourceRssUrl?: string
  classes: ReturnType<typeof getClasses>
}) {
  const canonicalPlatform = detectFeedPlatform({
    sourceId: item.sourceId,
    sourceName: item.sourceName,
    url: item.link,
    sourceUrl,
  })

  return (
    <li className={`${classes.card} p-4 ${stage.item}`}>
      <div className="flex flex-col gap-2">
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className={`text-[1.03rem] font-medium hover:underline ${classes.itemTitle}`}
        >
          {item.title}
        </a>
        <div className={`text-[0.92rem] ${classes.meta} flex flex-wrap items-center gap-2 ${stage.stamp}`}>
          <ExternalLink
            href={sourceUrl}
            target="_blank"
            className={`inline-flex items-center gap-1 transition-colors hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 ${classes.link} ${classes.linkFocus}`}
          >
            <PlatformIcon platform={canonicalPlatform} size={18} />
            {item.sourceName}
          </ExternalLink>
          {sourceRssUrl ? (
            <a
              href={sourceRssUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open RSS feed for ${item.sourceName}`}
              className={`inline-flex items-center transition-colors focus-visible:outline-none focus-visible:ring-2 ${classes.link} ${classes.linkFocus}`}
            >
              <Rss className="h-4 w-4" />
            </a>
          ) : null}
          <span>·</span>
          <time dateTime={item.publishedAt}>{dateFormatter.format(new Date(item.publishedAt))}</time>
          {item.hasVideo ? (
            <span className="inline-flex items-center gap-1 text-xs opacity-80">
              <Video className="h-3.5 w-3.5" aria-hidden="true" />
              Video
            </span>
          ) : null}
          {item.featured ? (
            <span className="inline-flex items-center gap-1 text-xs opacity-80" title="Featured">
              <Pin className="h-3 w-3" aria-hidden="true" />
              Featured
            </span>
          ) : null}
        </div>
        <FeedItemBody
          body={item.body ?? item.summary}
          bodyFormat={item.bodyFormat}
          codeLanguage={item.codeLanguage}
          continueHref={item.link}
          continueLinkClassName={`text-sm underline underline-offset-4 ${classes.link}`}
          className={`text-[1.01rem] ${classes.body}`}
        />
        {item.alsoSharedTo && item.alsoSharedTo.length > 0 ? (
          <div className={`flex items-center justify-end gap-1.5 text-xs ${classes.meta}`}>
            <span>Also on:</span>
            <span className="flex flex-wrap items-center justify-end gap-0.5">
              {item.alsoSharedTo.map((shared, index) => {
                const platformInput = {
                  sourceId: shared.sourceId,
                  sourceName: shared.sourceName,
                  url: shared.link,
                }
                const platform = detectFeedPlatform(platformInput)
                const platformLabel =
                  platform === "unknown"
                    ? shared.sourceName || getFeedPlatformLabel(platformInput)
                    : getFeedPlatformLabel(platformInput)

                return (
                  <a
                    key={`${item.id}-${shared.sourceId}-${index}`}
                    href={shared.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View this item on ${platformLabel}`}
                    title={platformLabel}
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors hover:bg-current/10 focus-visible:outline-none focus-visible:ring-2 ${classes.link} ${classes.linkFocus}`}
                  >
                    <PlatformIcon platform={platform} size={18} />
                  </a>
                )
              })}
            </span>
          </div>
        ) : null}
      </div>
    </li>
  )
}

type FeedPagination = {
  currentPage: number
  totalPages: number
  itemsPerPage: number
  totalItems: number
}

type FeedSourceFilter = {
  options: FeedSourceOption[]
  active: FeedPlatform | null
  totalItems: number
}

const getFeedHref = (page: number, source: FeedPlatform | null) => {
  const params = new URLSearchParams()
  if (source) params.set("source", source)
  if (page > 1) params.set("page", String(page))
  const query = params.toString()
  return query ? `/feed?${query}` : "/feed"
}

function FeedSourceFilterControls({ filter }: { filter: FeedSourceFilter }) {
  const { themeKind } = useAppTheme()
  const text = getFilterTextClasses(themeKind)

  if (filter.options.length < 2) return null

  const activeOption = filter.options.find((option) => option.platform === filter.active)
  const triggerLabel = activeOption ? `Source: ${activeOption.label}` : "Source: All"

  const itemClass = `flex items-center gap-2 ${text.item}`

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`Filter feed by source, currently ${activeOption ? activeOption.label : "All"}`}
          className={getFilterTriggerClass(themeKind, filter.active !== null)}
        >
          {triggerLabel}
          <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className={`z-80 max-h-80 w-64 overflow-y-auto ${text.menu}`}>
        <DropdownMenuLabel>Source</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild className={itemClass}>
          <Link href={getFeedHref(1, null)} scroll={false} aria-current={filter.active === null ? "true" : undefined}>
            <span className="flex h-4 w-4 items-center justify-center" aria-hidden="true">
              {filter.active === null ? <Check className="h-3.5 w-3.5" /> : null}
            </span>
            <span className="flex-1">All</span>
            <span className="text-xs opacity-70">{filter.totalItems}</span>
          </Link>
        </DropdownMenuItem>
        {filter.options.map((option) => (
          <DropdownMenuItem key={option.platform} asChild className={itemClass}>
            <Link
              href={getFeedHref(1, option.platform)}
              scroll={false}
              aria-current={filter.active === option.platform ? "true" : undefined}
            >
              <span className="flex h-4 w-4 items-center justify-center" aria-hidden="true">
                {filter.active === option.platform ? <Check className="h-3.5 w-3.5" /> : null}
              </span>
              <PlatformIcon platform={option.platform} size={16} />
              <span className="flex-1 truncate">{option.label}</span>
              <span className="text-xs opacity-70">{option.count}</span>
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function FeedPaginationControls({
  pagination,
  source,
  classes,
}: {
  pagination: FeedPagination
  source: FeedPlatform | null
  classes: ReturnType<typeof getClasses>
}) {
  if (pagination.totalPages <= 1) {
    return null
  }

  return (
    <nav aria-label="Feed pagination" className="flex flex-wrap items-center justify-between gap-3 pt-2">
      <Link
        href={getFeedHref(Math.max(1, pagination.currentPage - 1), source)}
        aria-disabled={pagination.currentPage <= 1}
        className={`text-sm underline underline-offset-4 ${pagination.currentPage <= 1 ? "pointer-events-none opacity-50" : classes.link}`}
      >
        Previous
      </Link>

      <span className={`text-sm ${classes.meta}`}>
        Page {pagination.currentPage} of {pagination.totalPages} ({pagination.totalItems} items)
      </span>

      <Link
        href={getFeedHref(Math.min(pagination.totalPages, pagination.currentPage + 1), source)}
        aria-disabled={pagination.currentPage >= pagination.totalPages}
        className={`text-sm underline underline-offset-4 ${pagination.currentPage >= pagination.totalPages ? "pointer-events-none opacity-50" : classes.link}`}
      >
        Next
      </Link>
    </nav>
  )
}

export function FeedPageClient({
  feed,
  pagination,
  sourceFilter,
}: {
  feed: AggregatedFeed
  pagination: FeedPagination
  sourceFilter: FeedSourceFilter
}) {
  const { themeKind } = useAppTheme()
  const classes = getClasses(themeKind)
  const sourceById = new Map(feed.sources.map((source) => [source.id, source]))

  return (
    <main className={`min-h-screen flex flex-col ${classes.page} ${stage.index}`}>
      {classes.showOutrunGrid && <OutrunGrid mastheadClassName={stage.shade} tone="coral" />}
      <Navbar current="Feed" />

      <section className={`pt-24 flex-1 ${stage.wrap}`}>
        <div className={`container mx-auto px-4 py-12 md:py-24 ${stage.wrap} ${stage.stream}`}>
          <div className={`${classes.panel} space-y-12 ${stage.shell}`}>
            <div className={`space-y-4 ${stage.mast} ${stage.feedMast}`}>
              <h1
                className={`text-4xl md:text-5xl font-bold tracking-tighter ${classes.heading} ${classes.headingAccent}`}
              >
                Feed
              </h1>
              <p className={`text-xl max-w-3xl ${classes.body}`}>
                A consolidated stream of my writing and activity, powered by RSS/Atom.
              </p>
              <a
                href={navigationHref(LINKS.feed.url)}
                className={`inline-flex items-center gap-2 text-sm underline underline-offset-4 ${classes.link}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open consolidated RSS feed"
              >
                <Rss className="h-4 w-4" /> RSS
              </a>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className={`text-2xl font-semibold tracking-tight ${classes.heading} ${stage.sectionTitle}`}>Latest Items</h2>
                <FeedSourceFilterControls filter={sourceFilter} />
              </div>
              {feed.items.length === 0 ? (
                <p className={classes.body}>
                  {sourceFilter.active ? "Nothing from this source yet." : "No feed items available right now."}
                </p>
              ) : (
                <>
                  <ul className="space-y-3">
                    {feed.items.map((item) => {
                      const source = sourceById.get(item.sourceId)
                      return (
                        <FeedItemCard
                          key={item.id}
                          item={item}
                          sourceUrl={source?.siteUrl ?? item.sourceUrl}
                          sourceRssUrl={source?.rssUrl}
                          classes={classes}
                        />
                      )
                    })}
                  </ul>
                  <FeedPaginationControls pagination={pagination} source={sourceFilter.active} classes={classes} />
                </>
              )}
            </div>

            <p className={`text-xs ${classes.meta}`}>Generated at {dateFormatter.format(new Date(feed.generatedAt))}</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
