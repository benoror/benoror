import type { PortfolioItem } from "@workspace/data/web/portfolio"

export type PortfolioFacetKey = "category" | "venue" | "tag"

export type PortfolioFilters = {
  q: string
  category: string[]
  venue: string[]
  tag: string[]
}

export type PortfolioFacetOption = { value: string; count: number }

export const EMPTY_FILTERS: PortfolioFilters = { q: "", category: [], venue: [], tag: [] }

const MAX_TAG_OPTIONS = 12
const MIN_TAG_COUNT = 2

type ParamReader = { get(name: string): string | null }

const splitList = (value: string | null): string[] =>
  (value ?? "")
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean)

export function parseFilters(params: ParamReader): PortfolioFilters {
  return {
    q: (params.get("q") ?? "").trim(),
    category: splitList(params.get("category")),
    venue: splitList(params.get("venue")),
    tag: splitList(params.get("tag")),
  }
}

export function hasActiveFilters(filters: PortfolioFilters): boolean {
  return filters.q !== "" || filters.category.length > 0 || filters.venue.length > 0 || filters.tag.length > 0
}

const matchesQuery = (item: PortfolioItem, query: string): boolean => {
  if (!query) return true
  const haystack = [item.title, item.description, item.category, item.venue ?? "", ...item.techStack]
    .join(" ")
    .toLowerCase()
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term))
}

const matchesAny = (selected: string[], values: string[]): boolean =>
  selected.length === 0 || selected.some((choice) => values.includes(choice))

/** OR within a facet, AND across facets and the text query. */
export function applyFilters(items: PortfolioItem[], filters: PortfolioFilters): PortfolioItem[] {
  return items.filter(
    (item) =>
      matchesQuery(item, filters.q) &&
      matchesAny(filters.category, [item.category]) &&
      matchesAny(filters.venue, item.venue ? [item.venue] : []) &&
      matchesAny(filters.tag, item.techStack),
  )
}

const countBy = (values: string[]): PortfolioFacetOption[] => {
  const counts = new Map<string, number>()
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1)
  return [...counts.entries()]
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value))
}

export function getFacetOptions(items: PortfolioItem[]): Record<PortfolioFacetKey, PortfolioFacetOption[]> {
  return {
    category: countBy(items.map((item) => item.category)),
    venue: countBy(items.flatMap((item) => (item.venue ? [item.venue] : []))),
    tag: countBy(items.flatMap((item) => item.techStack))
      .filter((option) => option.count >= MIN_TAG_COUNT)
      .slice(0, MAX_TAG_OPTIONS),
  }
}

export function toggleValue(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((entry) => entry !== value) : [...list, value]
}

export function serializeFilters(filters: PortfolioFilters, tab: string, defaultTab: string): string {
  const params = new URLSearchParams()
  if (tab !== defaultTab) params.set("tab", tab)
  if (filters.q) params.set("q", filters.q)
  if (filters.category.length) params.set("category", filters.category.join("|"))
  if (filters.venue.length) params.set("venue", filters.venue.join("|"))
  if (filters.tag.length) params.set("tag", filters.tag.join("|"))
  return params.toString()
}
