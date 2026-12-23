"use client"

import { useId, useRef, useState, type KeyboardEvent } from "react"
import { ExternalLink } from "lucide-react"
import type { PortfolioVersion } from "@workspace/data/web/portfolio"
import { Badge } from "@workspace/ui/components/badge"
import { useAppTheme } from "@/hooks/use-app-theme"
import { pickBlueThemeValue } from "@/lib/theme-styles"
import { getClasses as getDetailClasses } from "@/app/podcast/podcast-page.theme"
import { getClasses as getTabClasses } from "@/app/portfolio/portfolio-tabs.variants"

export type VersionTabsProps = {
  versions: PortfolioVersion[]
}

function newestFirst(versions: PortfolioVersion[]): PortfolioVersion[] {
  return [...versions].reverse()
}

export default function VersionTabs({ versions }: VersionTabsProps) {
  const { themeKind } = useAppTheme()
  const detail = getDetailClasses(themeKind)
  const tabs = getTabClasses(themeKind)
  const baseId = useId()

  const ordered = newestFirst(versions)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  if (ordered.length === 0) return null

  const selected = ordered[selectedIndex] ?? ordered[0]
  const showTablist = ordered.length > 1

  const selectIndex = (index: number) => {
    const next = Math.max(0, Math.min(index, ordered.length - 1))
    setSelectedIndex(next)
  }

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!showTablist) return

    let nextIndex: number | null = null
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % ordered.length
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + ordered.length) % ordered.length
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = ordered.length - 1
    }

    if (nextIndex === null) return
    event.preventDefault()
    selectIndex(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  const panelId = `${baseId}-panel`
  const tabIdFor = (index: number) => `${baseId}-tab-${index}`

  return (
    <section className="space-y-4" aria-label="Versions">
      <h2 className={`text-2xl font-semibold tracking-tight ${detail.heading}`}>Versions</h2>

      {showTablist ? (
        <div
          role="tablist"
          aria-label="Version history"
          className={`flex flex-wrap gap-1 border-b overflow-x-auto pb-0 ${pickBlueThemeValue(
            themeKind,
            "border-cyan-400/25",
            "border-sky-200",
          )}`}
        >
          {ordered.map((entry, index) => {
            const isSelected = index === selectedIndex
            const isLatest = index === 0
            return (
              <button
                key={entry.version}
                ref={(node) => {
                  tabRefs.current[index] = node
                }}
                type="button"
                role="tab"
                id={tabIdFor(index)}
                aria-selected={isSelected}
                aria-controls={panelId}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectIndex(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={tabs.tab(isSelected)}
              >
                <span className="inline-flex items-center gap-2">
                  <span>{entry.version}</span>
                  {isLatest ? (
                    <span className={`${tabs.tabCount} text-[0.65rem] uppercase tracking-wide`}>
                      Latest
                    </span>
                  ) : null}
                </span>
                {isSelected ? <span className={tabs.tabIndicator} aria-hidden="true" /> : null}
              </button>
            )
          })}
        </div>
      ) : null}

      {selected ? (
        <div
          role="tabpanel"
          id={panelId}
          aria-labelledby={showTablist ? tabIdFor(selectedIndex) : undefined}
          className={`rounded-2xl border p-4 md:p-5 space-y-4 ${detail.card}`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="secondary"
              className={`rounded-full border px-3 py-1 text-sm font-medium ${detail.chip}`}
            >
              {selected.version}
            </Badge>
            {selectedIndex === 0 && showTablist ? (
              <Badge
                variant="outline"
                className={`rounded-full border px-3 py-1 text-sm font-medium ${detail.chip}`}
              >
                Latest
              </Badge>
            ) : null}
            {selected.status ? (
              <Badge
                variant="outline"
                className={`rounded-full border px-3 py-1 text-sm font-medium ${detail.chip}`}
              >
                {selected.status}
              </Badge>
            ) : null}
            {selected.date ? (
              <span className={`text-sm ${detail.meta}`}>{selected.date}</span>
            ) : null}
          </div>

          <p className={`text-base leading-relaxed ${detail.body}`}>{selected.notes}</p>

          {selected.highlights && selected.highlights.length > 0 ? (
            <ul className={`list-disc space-y-1.5 pl-5 text-sm leading-relaxed ${detail.body}`}>
              {selected.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}

          {selected.url ? (
            <a
              href={selected.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 ${detail.chip} ${detail.linkFocus}`}
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              {selected.urlLabel ?? "Files"}
            </a>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}
