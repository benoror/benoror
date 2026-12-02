import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { filterFeedItemsByPlatform, getFeedSourceOptions, getItemPlatforms, isFeedPlatform } from "./filter.ts"

const blogPost = {
  sourceId: "bear_blog",
  sourceName: "Blog",
  sourceUrl: "https://benoror.bearblog.dev",
  link: "https://benoror.bearblog.dev/post/",
  alsoSharedTo: [{ sourceId: "linkedin_posts", sourceName: "LinkedIn", link: "https://www.linkedin.com/feed/update/1" }],
}
const linkedinPost = {
  sourceId: "linkedin_posts",
  sourceName: "LinkedIn",
  sourceUrl: "https://linkedin.com/in/benoror",
  link: "https://www.linkedin.com/feed/update/2",
}
const xPost = {
  sourceId: "x_posts",
  sourceName: "X",
  sourceUrl: "https://x.com/benoror",
  link: "https://x.com/benoror/status/3",
}
const items = [blogPost, linkedinPost, xPost]

describe("feed source filter", () => {
  test("an item counts for its own platform and its Also on platforms", () => {
    assert.deepEqual(getItemPlatforms(blogPost).sort(), ["bear", "linkedin"])
  })

  test("options are counted and sorted by count then label", () => {
    assert.deepEqual(getFeedSourceOptions(items), [
      { platform: "linkedin", label: "LinkedIn", count: 2 },
      { platform: "bear", label: "Bear Blog", count: 1 },
      { platform: "x", label: "X", count: 1 },
    ])
  })

  test("filtering keeps twins and drops other platforms", () => {
    assert.deepEqual(filterFeedItemsByPlatform(items, "linkedin"), [blogPost, linkedinPost])
    assert.deepEqual(filterFeedItemsByPlatform(items, "x"), [xPost])
    assert.deepEqual(filterFeedItemsByPlatform(items, null), items)
  })

  test("unknown source params are rejected", () => {
    const options = getFeedSourceOptions(items)
    assert.equal(isFeedPlatform("x", options), true)
    assert.equal(isFeedPlatform("bluesky", options), false)
    assert.equal(isFeedPlatform(undefined, options), false)
  })
})
