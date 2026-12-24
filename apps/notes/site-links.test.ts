import assert from "node:assert/strict"
import { test } from "node:test"
import type { Element, Root } from "hast"
import { resolveNoteLinks } from "./site-links"
import type { FullSlug } from "./quartz/util/path"

function resolve(target: string) {
  const node: Element = {
    type: "element",
    tagName: "a",
    children: [{ type: "text", value: "label" }],
    properties: { href: `../${target}#part`, "data-slug": target },
  }
  const root: Root = { type: "root", children: [node] }
  const files = [{ slug: "Wiki/Guide" as FullSlug, frontmatter: { title: "Guide: Start", tags: [] } }]
  resolveNoteLinks(root, "Wiki/index" as FullSlug, files, [
    "Wiki/Guide",
    "Wiki/README",
    "Agents/README",
  ] as FullSlug[])
  return node
}

test("ambiguous vault filenames use the adjacent page and keep its fragment", () => {
  assert.equal(resolve("README").properties.href, "../Wiki/README#part")
})

test("a unique frontmatter title can differ from the published filename", () => {
  assert.equal(resolve("Guide:-Start").properties.href, "../Wiki/Guide#part")
})

test("unpublished vault references preserve their text without a dead anchor", () => {
  const node = resolve("not-published")
  assert.equal(node.properties.href, undefined)
  assert.equal(node.tagName, "span")
  assert.deepEqual(node.children, [{ type: "text", value: "label" }])
})
