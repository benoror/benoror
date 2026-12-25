import { resolveSites, siteHref } from "@workspace/utils/sites"
import { visit } from "unist-util-visit"
import type { Root } from "hast"
import type { QuartzPluginData } from "./quartz/plugins/vfile"
import { resolveRelative, slugifyFilePath, type FilePath, type FullSlug } from "./quartz/util/path"

export const sites = resolveSites("notes", process.env)

// Quartz resolves unique filenames before it knows the published page titles.
// On the cloned output tree we can also resolve repeated names (README, SKILL)
// beside the current file and wiki titles with punctuation stripped on disk.
export function resolveNoteLinks(
  root: Root,
  slug: FullSlug,
  files: QuartzPluginData[],
  allSlugs: FullSlug[],
) {
  const directory = slug.slice(0, slug.lastIndexOf("/") + 1)
  const exists = (target: string) => allSlugs.includes(target as FullSlug)

  visit(root, "element", (node) => {
    if (node.tagName !== "a" || typeof node.properties.href !== "string") return
    const href = node.properties.href
    const target = node.properties["data-slug"]
    if (typeof target !== "string") {
      const resolved = siteHref(sites, href)
      if (resolved) node.properties.href = resolved
      else delete node.properties.href
      return
    }
    if (exists(target) || target.startsWith("tags/") || allSlugs.some((s) => s.startsWith(`${target}/`)))
      return

    const nearby = (directory + target) as FullSlug
    const matches = files.filter((file) => {
      const title = file.frontmatter?.title?.split("|")[0]?.trim()
      return title && slugifyFilePath(`${title}.md` as FilePath) === target
    })
    const match = exists(nearby) ? nearby : matches.length === 1 ? matches[0]?.slug : undefined
    if (match) {
      node.properties.href = resolveRelative(slug, match) + (href.match(/[?#].*$/)?.[0] ?? "")
      node.properties["data-slug"] = match
    } else {
      // Some synced documents refer to files outside the published vault.
      // Keep their labels, not dead anchors or invented repository URLs.
      node.tagName = "span"
      node.properties = {}
    }
  })
}
