"use client"

import { ChevronDown, Search, X } from "lucide-react"
import styles from "./cards.module.css"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"
import { Input } from "@workspace/ui/components/input"
import { useAppTheme } from "@/hooks/use-app-theme"
import { getFilterTextClasses, getFilterTriggerClass } from "@/lib/theme/filter-chip"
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

function FacetDropdown({
  label,
  selected,
  options,
  onToggle,
  triggerClass,
  menuClass,
  itemClass,
}: {
  label: string
  selected: string[]
  options: PortfolioFacetOption[]
  onToggle: (value: string) => void
  triggerClass: string
  menuClass: string
  itemClass: string
}) {
  const triggerLabel = selected.length > 0 ? `${label} (${selected.length})` : label

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={
            selected.length > 0
              ? `${label}, ${selected.length} selected`
              : `Filter by ${label.toLowerCase()}`
          }
          className={triggerClass}
        >
          {triggerLabel}
          <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className={`z-80 max-h-72 w-64 overflow-y-auto ${menuClass}`}>
        <DropdownMenuLabel>{label}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {options.map((option) => (
          <DropdownMenuCheckboxItem
            key={option.value}
            checked={selected.includes(option.value)}
            // Keep the menu open so several values can be checked in one pass.
            onSelect={(event) => event.preventDefault()}
            onCheckedChange={() => onToggle(option.value)}
            className={itemClass}
          >
            <span className="flex-1 truncate">{option.value}</span>
            <span className="text-xs opacity-70">{option.count}</span>
          </DropdownMenuCheckboxItem>
        ))}
        {selected
          .filter((value) => !options.some((option) => option.value === value))
          .map((value) => (
            <DropdownMenuCheckboxItem
              key={value}
              checked
              onSelect={(event) => event.preventDefault()}
              onCheckedChange={() => onToggle(value)}
              className={itemClass}
            >
              <span className="flex-1 truncate">{value}</span>
            </DropdownMenuCheckboxItem>
          ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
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
    <section aria-label="Filter portfolio" className={`mb-8 px-2 md:px-8 ${styles.filters}`}>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative w-full lg:max-w-sm lg:flex-none">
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

        <div className="flex flex-wrap items-center gap-2 lg:ml-auto lg:justify-end">
          {facets.map((key) => (
            <FacetDropdown
              key={key}
              label={FACET_LABELS[key]}
              selected={filters[key]}
              options={options[key]}
              onToggle={(value) => onChange({ ...filters, [key]: toggleValue(filters[key], value) })}
              triggerClass={getFilterTriggerClass(themeKind, filters[key].length > 0)}
              menuClass={text.menu}
              itemClass={text.item}
            />
          ))}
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
              Clear
            </button>
          ) : null}
        </div>
      </div>
    </section>
  )
}
