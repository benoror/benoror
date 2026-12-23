import { LINKS } from "@workspace/data/shared/profile"
import {
  portfolioItems,
  type PortfolioItem,
} from "@workspace/data/web/portfolio"

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** Stable URL slug for a portfolio item. Matches the existing data `id`. */
export function getPortfolioItemSlug(item: Pick<PortfolioItem, "id">): string {
  return item.id
}

export function getPortfolioItemPath(slug: string): string {
  return `/portfolio/${slug}`
}

export function getPortfolioItemUrl(slug: string): string {
  const websiteUrl = LINKS.website.url.replace(/\/$/, "")
  return `${websiteUrl}${getPortfolioItemPath(slug)}`
}

/** Index path that restores the tab the item belongs to (default tab omitted). */
export function getPortfolioIndexPath(section?: PortfolioItem["section"]): string {
  if (!section || section === "projects") return "/portfolio"
  // Talks and publications share the Media tab; canonicalize to ?tab=media.
  return "/portfolio?tab=media"
}

export function getPortfolioItem(slug: string): PortfolioItem | undefined {
  return portfolioItems.find((item) => getPortfolioItemSlug(item) === slug)
}

export function getPortfolioSlugs(): string[] {
  const slugs = portfolioItems.map(getPortfolioItemSlug)
  const seen = new Set<string>()
  for (const slug of slugs) {
    if (!SLUG_PATTERN.test(slug)) {
      throw new Error(`Portfolio item slug is not URL-safe: ${slug}`)
    }
    if (seen.has(slug)) {
      throw new Error(`Duplicate portfolio item slug: ${slug}`)
    }
    seen.add(slug)
  }
  return slugs
}

export function getYouTubeEmbedUrl(url?: string): string | undefined {
  if (!url) return undefined

  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return undefined
  }

  const host = parsed.hostname.replace(/^www\./, "").toLowerCase()
  const list = parsed.searchParams.get("list")

  if (host === "youtu.be") {
    const id = parsed.pathname.split("/").filter(Boolean)[0]
    return id ? `https://www.youtube-nocookie.com/embed/${id}` : undefined
  }

  if (host === "youtube.com" || host.endsWith(".youtube.com")) {
    const videoId = parsed.searchParams.get("v")
    if (videoId) return `https://www.youtube-nocookie.com/embed/${videoId}`

    const parts = parsed.pathname.split("/").filter(Boolean)
    if (
      (parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live") &&
      parts[1] &&
      parts[1] !== "videoseries"
    ) {
      return `https://www.youtube-nocookie.com/embed/${parts[1]}`
    }
    if ((parts[0] === "playlist" || parts[0] === "embed") && list) {
      return `https://www.youtube-nocookie.com/embed/videoseries?list=${list}`
    }
    if (list) {
      return `https://www.youtube-nocookie.com/embed/videoseries?list=${list}`
    }
  }

  return undefined
}

export function getSlidesEmbedUrl(url?: string): string | undefined {
  if (!url) return undefined

  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return undefined
  }

  const host = parsed.hostname.replace(/^www\./, "").toLowerCase()
  if (host !== "slides.com") return undefined

  const parts = parsed.pathname.split("/").filter(Boolean)
  if (parts.length < 2) return undefined
  return `https://slides.com/${parts[0]}/${parts[1]}/embed`
}

export function isDirectVideoUrl(url?: string): boolean {
  if (!url) return false
  try {
    const pathname = new URL(url).pathname.toLowerCase()
    return pathname.endsWith(".mp4") || pathname.endsWith(".webm")
  } catch {
    return false
  }
}
