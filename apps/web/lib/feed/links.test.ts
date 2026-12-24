import assert from "node:assert/strict"
import { test } from "node:test"
import { PRODUCTION, resolveSites, siteHref } from "@workspace/utils/sites"
import { feedHtmlLinks, feedLinks } from "./links.ts"
import type { AggregatedFeed } from "../feed"

const feed: AggregatedFeed = {
  generatedAt: "2026-01-01",
  sources: [
    {
      id: "notes",
      name: "Notes",
      siteUrl: PRODUCTION.notes,
      rssUrl: `${PRODUCTION.notes}/index.xml`,
      status: "active",
    },
  ],
  items: [
    {
      id: "id-1",
      title: "Episode",
      sourceId: "podcast",
      sourceName: "Podcast",
      publishedAt: "2026-01-01",
      link: `${PRODUCTION.podcast}/episode`,
      sourceUrl: PRODUCTION.podcast,
      alsoSharedTo: [
        { sourceId: "notes", sourceName: "Notes", link: `${PRODUCTION.notes}/Work/Example#one` },
        { sourceId: "external", sourceName: "Elsewhere", link: "https://example.org" },
      ],
    },
  ],
}

test("activity and RSS map source, share and episode anchors without changing canonical inputs", () => {
  const sites = resolveSites("web", {})
  const nav = feedLinks(feed, (url) => siteHref(sites, url))
  assert.equal(nav.items[0]?.link, "/podcast/episode")
  assert.equal(nav.items[0]?.sourceUrl, "/podcast")
  assert.equal(nav.items[0]?.alsoSharedTo?.[0]?.link, "http://localhost:3002/Work/Example#one")
  assert.equal(nav.sources[0]?.rssUrl, "http://localhost:3002/index.xml")
  const rss = feedLinks(feed, (url) => siteHref(sites, url, { absolute: true }))
  assert.equal(rss.items[0]?.link, "http://localhost:3000/podcast/episode")
  assert.equal(feed.items[0]?.link, `${PRODUCTION.podcast}/episode`)
  assert.equal(feed.items[0]?.alsoSharedTo?.[0]?.link, `${PRODUCTION.notes}/Work/Example#one`)
})

test("a missing Notes preview drops only its outbound links", () => {
  const sites = resolveSites("web", { VERCEL_ENV: "preview" })
  const result = feedLinks(feed, (url) => siteHref(sites, url))
  assert.deepEqual(result.sources, [])
  assert.equal(result.items[0]?.link, "/podcast/episode")
  assert.deepEqual(
    result.items[0]?.alsoSharedTo?.map((item) => item.link),
    ["https://example.org"],
  )
})

test("HTML feed links preserve external attributes, code, hashes and query strings", () => {
  const sites = resolveSites("web", { VERCEL_ENV: "preview" })
  const html = `<a title="Go" href='${PRODUCTION.portfolio}/a?b=c#d'>item</a><a href="${PRODUCTION.notes}">note</a><a href="https://example.org">elsewhere</a><code>${PRODUCTION.web}</code>`
  assert.equal(
    feedHtmlLinks(html, (url) => siteHref(sites, url)),
    `<a title="Go" href="/portfolio/a?b=c#d">item</a><a>note</a><a href="https://example.org">elsewhere</a><code>${PRODUCTION.web}</code>`,
  )
})
