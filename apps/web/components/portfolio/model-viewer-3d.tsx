"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import type { PortfolioModel3D } from "@workspace/data/web/portfolio"
import { Badge } from "@workspace/ui/components/badge"
import { useAppTheme } from "@/hooks/use-app-theme"
import { getClasses } from "@/app/podcast/podcast-page.theme"

const ModelViewer3DCanvas = dynamic(
  () => import("@/components/portfolio/model-viewer-3d-canvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[20rem] items-center justify-center">
        <p className="text-sm opacity-80">Loading 3D viewer...</p>
      </div>
    ),
  },
)

export type ModelViewer3DProps = {
  models: PortfolioModel3D[]
}

export default function ModelViewer3D({ models }: ModelViewer3DProps) {
  const { themeKind } = useAppTheme()
  const classes = getClasses(themeKind)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [resetToken, setResetToken] = useState(0)
  const [remountToken, setRemountToken] = useState(0)
  const [loadError, setLoadError] = useState<string | null>(null)

  const selected = models[selectedIndex] ?? models[0]
  const hasMultiple = models.length > 1

  if (!selected) return null

  const metaChips = [
    selected.version ? { label: selected.version } : null,
    selected.fileSize ? { label: selected.fileSize } : null,
    selected.dimensions ? { label: selected.dimensions } : null,
  ].filter(Boolean) as { label: string }[]

  const handleSelectModel = (index: number) => {
    if (index === selectedIndex) return
    setSelectedIndex(index)
    setLoadError(null)
  }

  const handleRetry = () => {
    setLoadError(null)
    setRemountToken((value) => value + 1)
  }

  const handleReady = () => {
    setLoadError(null)
  }

  return (
    <section className="space-y-4" aria-label="3D Viewer">
      <h2 className={`text-2xl font-semibold tracking-tight ${classes.heading}`}>
        3D Viewer
      </h2>

      <div className={`rounded-2xl border p-4 md:p-5 space-y-4 ${classes.card}`}>
        <div className="space-y-2">
          <p className={`text-base font-medium ${classes.heading}`}>{selected.label}</p>
          {metaChips.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {metaChips.map((chip) => (
                <Badge
                  key={chip.label}
                  variant="secondary"
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${classes.chip}`}
                >
                  {chip.label}
                </Badge>
              ))}
            </div>
          ) : null}
          {selected.note ? (
            <p className={`text-sm leading-relaxed ${classes.body}`}>{selected.note}</p>
          ) : null}
        </div>

        {hasMultiple ? (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Choose 3D model">
            {models.map((model, index) => {
              const isActive = index === selectedIndex
              return (
                <button
                  key={`${model.src}-${model.label}`}
                  type="button"
                  onClick={() => handleSelectModel(index)}
                  className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 ${classes.chip} ${classes.linkFocus} ${
                    isActive ? "ring-2 ring-current/30" : ""
                  }`}
                  aria-pressed={isActive}
                >
                  {model.label}
                </button>
              )
            })}
          </div>
        ) : null}

        <div className="space-y-3">
          <div
            className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl ring-1 ${classes.coverRing} bg-slate-950/80`}
          >
            <ModelViewer3DCanvas
              key={`${selected.src}-${selectedIndex}-${remountToken}`}
              model={selected}
              resetToken={resetToken}
              onError={setLoadError}
              onReady={handleReady}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setResetToken((value) => value + 1)}
              className={`inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 ${classes.chip} ${classes.linkFocus}`}
            >
              Reset view
            </button>
            {loadError ? (
              <button
                type="button"
                onClick={handleRetry}
                className={`inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 ${classes.chip} ${classes.linkFocus}`}
              >
                Retry
              </button>
            ) : null}
            <span className={`text-xs ${classes.meta}`}>
              Drag to orbit, scroll to zoom
            </span>
          </div>

          {loadError ? (
            <p className={`text-sm ${classes.body}`}>{loadError}</p>
          ) : null}
        </div>
      </div>
    </section>
  )
}
