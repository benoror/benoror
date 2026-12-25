"use client"

import { useEffect, useMemo, useState } from "react"
import type { PortfolioItem } from "@workspace/data/web/portfolio"
import PortfolioFilterBar from "@/components/portfolio/portfolio-filters"
import {
  applyFilters,
  EMPTY_FILTERS,
  getFacetOptions,
  parseFilters,
  serializeFilters,
  type PortfolioFilters,
} from "@/lib/portfolio-filters"
import PortfolioGrid from "@/components/portfolio/portfolio-grid"
import OutrunGrid from "@/components/outrun-hero-background"
import { motion } from "framer-motion"
import { useAppTheme } from "@/hooks/use-app-theme"
import { getClasses } from "./portfolio-page.theme"
import { useAmbientMotion } from "@/components/ambient-motion"
import stage from "@/components/section-stage.module.css"

/** Canonical portfolio tabs. Legacy `talks` / `publications` query values map to Media. */
type PortfolioTab = "projects" | "media"

const DEFAULT_TAB: PortfolioTab = "projects"
const MEDIA_TAB_ALIASES = new Set(["media", "talks", "publications"])

const resolvePortfolioTab = (value: string | null): PortfolioTab | null => {
  if (value === "projects") return "projects"
  if (value && MEDIA_TAB_ALIASES.has(value)) return "media"
  return null
}

interface PortfolioClientTabsProps {
  projects: PortfolioItem[]
  media: PortfolioItem[]
}

export default function PortfolioClientTabs({ projects, media }: PortfolioClientTabsProps) {
  const { themeKind } = useAppTheme()
  const classes = getClasses(themeKind)
  const { paused } = useAmbientMotion()
  // The page is prerendered with the default view (all projects). Tab and filters are then restored from the
  // URL on mount and written back with replaceState, so a filtered view can be shared without a server render.
  const [activeTab, setActiveTab] = useState<PortfolioTab>(DEFAULT_TAB)
  const [filters, setFilters] = useState<PortfolioFilters>(EMPTY_FILTERS)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const tabParam = params.get("tab")
    const resolved = resolvePortfolioTab(tabParam)
    if (resolved) setActiveTab(resolved)
    setFilters(parseFilters(params))
    // Canonicalize legacy ?tab=talks|publications to ?tab=media without losing filters.
    if (tabParam === "talks" || tabParam === "publications") {
      const query = serializeFilters(parseFilters(params), "media", DEFAULT_TAB)
      window.history.replaceState(
        null,
        "",
        query ? `${window.location.pathname}?${query}` : window.location.pathname,
      )
    }
  }, [])

  const syncUrl = (tab: PortfolioTab, next: PortfolioFilters) => {
    const query = serializeFilters(next, tab, DEFAULT_TAB)
    window.history.replaceState(null, "", query ? `${window.location.pathname}?${query}` : window.location.pathname)
  }

  const itemsByTab: Record<PortfolioTab, PortfolioItem[]> = { projects, media }
  const tabItems = itemsByTab[activeTab]
  const facetOptions = useMemo(() => getFacetOptions(tabItems), [tabItems])
  const filteredItems = useMemo(() => applyFilters(tabItems, filters), [tabItems, filters])

  const handleFiltersChange = (next: PortfolioFilters) => {
    setFilters(next)
    syncUrl(activeTab, next)
  }
  const handleTabChange = (tab: PortfolioTab) => {
    setActiveTab(tab)
    setFilters(EMPTY_FILTERS)
    syncUrl(tab, EMPTY_FILTERS)
  }
  const handleClear = () => handleFiltersChange(EMPTY_FILTERS)

  const tabs = [
    { id: "projects" as const, label: "Projects", count: projects.length },
    { id: "media" as const, label: "Media", count: media.length },
  ]

  return (
    <div className={stage.index}>
      {classes.showOutrunGrid && <OutrunGrid mastheadClassName={stage.shade} />}
      <div className={`container mx-auto px-4 pt-24 pb-12 ${stage.wrap}`}>
        <div className={`${classes.panel} ${stage.shell}`}>
          <div className={`${stage.mast} ${stage.portfolioMast}`}>
            <h1 className={`text-3xl md:text-5xl font-bold mb-8 text-center ${classes.heading} ${classes.headingAccent}`}>Portfolio</h1>
            {/* Tab Navigation */}
            <div className={`${stage.tabs} flex flex-wrap gap-1 border-b mb-8 overflow-x-auto pb-0 ${classes.tabBorder}`}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  aria-pressed={activeTab === tab.id}
                  className={classes.tab(activeTab === tab.id)}
                >
                  {tab.label}
                  <span className={classes.tabCount}>{tab.count}</span>

                  {activeTab === tab.id && (
                    <motion.div
                      className={classes.tabIndicator}
                      layoutId="activeTab"
                      initial={paused ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: paused ? 0 : 0.2 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <PortfolioFilterBar
            key={activeTab}
            filters={filters}
            options={facetOptions}
            total={tabItems.length}
            shown={filteredItems.length}
            onChange={handleFiltersChange}
            onClear={handleClear}
          />

          {/* Main Content */}
          <div className="min-h-[50vh]">
            <motion.div
              initial={paused ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: paused ? 0 : 0.3 }}
              key={activeTab}
            >
              {filteredItems.length > 0 ? (
                <PortfolioGrid items={filteredItems} />
              ) : (
                <p className="px-8 text-center opacity-80">Nothing matches those filters. Try clearing one.</p>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
