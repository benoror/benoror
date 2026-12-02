"use client"

import { Search, X } from "lucide-react"
import { Input } from "@workspace/ui/components/input"
import { useAppTheme } from "@/hooks/use-app-theme"
import { getFilterChipClass, getFilterTextClasses } from "@/lib/theme/filter-chip"
import {
  hasActiveFilters,
  toggleValue,
  type PortfolioFacetKey,
  type PortfolioFacetOption,
  type PortfolioFilters,
} from "@/lib/portfolio-filters"

type FacetOptions = Record<PortfolioFacetKey, PortfolioFacetOption[]>

const FACET_LABELS: Record<PortfolioFacetKey, string> = {
  category: "Type",
  venue: "Venue",
  tag: "Tech",
}

interface PortfolioFiltersProps {
  filters: PortfolioFilters
  options: FacetOptions
  total: number
  shown: number
  onChange: (next: PortfolioFilters) => void
  onClear: () => void
}

export default function PortfolioFilterBar({ filters, options, total, shown, onChange, onClear }: PortfolioFiltersProps) {
  const { themeKind } = useAppTheme()
  const text = getFilterTextClasses(themeKind)
  const active = hasActiveFilters(filters)

  // A facet with a single option cannot narrow anything, so hide it unless it is already selected.
  const facets = (Object.keys(FACET_LABELS) as PortfolioFacetKey[]).filter(
    (key) => options[key].length > 1 || filters[key].length > 0,
  )

  return (
    <section aria-label="Filter portfolio" className="mb-8 space-y-4 px-2 md:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-sm">
          <Search
            aria-hidden="true"
            className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${text.count}`}
          />
          <label htmlFor="portfolio-search" className="sr-only">
            Search portfolio
          </label>
          <Input
            id="portfolio-search"
            type="search"
            value={filters.q}
            onChange={(event) => onChange({ ...filters, q: event.target.value })}
            placeholder="Search title, topic or tech"
            autoComplete="off"
            className={`pl-9 ${text.input}`}
          />
        </div>
        <p role="status" aria-live="polite" className={`text-sm ${text.count}`}>
          {shown === total ? `${total} items` : `${shown} of ${total} items`}
        </p>
        {active ? (
          <button
            type="button"
            onClick={onClear}
            className={`inline-flex items-center gap-1 text-sm underline underline-offset-4 cursor-pointer ${text.label}`}
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear filters
          </button>
        ) : null}
      </div>

      {facets.map((key) => {
        const selected = filters[key]
        const group = (
          <div className="flex flex-wrap gap-2">
            {options[key].map((option) => {
              const isOn = selected.includes(option.value)
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isOn}
                  onClick={() => onChange({ ...filters, [key]: toggleValue(selected, option.value) })}
                  className={getFilterChipClass(themeKind, isOn)}
                >
                  {option.value}
                  <span className="text-xs opacity-70">{option.count}</span>
                </button>
              )
            })}
            {/* Keep selections from the URL visible even when they are not in this tab's options. */}
            {selected
              .filter((value) => !options[key].some((option) => option.value === value))
              .map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed
                  onClick={() => onChange({ ...filters, [key]: toggleValue(selected, value) })}
                  className={getFilterChipClass(themeKind, true)}
                >
                  {value}
                </button>
              ))}
          </div>
        )

        // Tech has the most chips, so keep it collapsed on small screens' first view.
        if (key === "tag") {
          return (
            <details key={key} open={selected.length > 0} className="group">
              <summary className={`cursor-pointer text-sm font-medium ${text.label}`}>
                {FACET_LABELS[key]}
                {selected.length > 0 ? ` (${selected.length} selected)` : ""}
              </summary>
              <div className="pt-2">{group}</div>
            </details>
          )
        }

        return (
          <fieldset key={key} className="space-y-2">
            <legend className={`text-sm font-medium ${text.label}`}>{FACET_LABELS[key]}</legend>
            {group}
          </fieldset>
        )
      })}
    </section>
  )
}
