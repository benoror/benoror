"use client"

import { useEffect, useRef } from "react"
import { useAmbientMotion } from "./ambient-motion"
import { camera, MOBILE_LAYOUT, skyHeight } from "./outrun/camera"
import { createLandscape, type SkyTone } from "./outrun/landscape"
import type { createHighway } from "./outrun/highway"

type Highway = ReturnType<typeof createHighway>

function afterLoadAndIdle(start: () => void) {
  let cancel: (() => void) | undefined
  const schedule = () => {
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2000 })
      cancel = () => window.cancelIdleCallback(id)
    } else {
      const id = setTimeout(start, 250)
      cancel = () => clearTimeout(id)
    }
  }
  if (document.readyState === "complete") schedule()
  else window.addEventListener("load", schedule, { once: true })
  return () => {
    window.removeEventListener("load", schedule)
    cancel?.()
  }
}

const approach = (from: number, to: number, rate: number, dt: number, epsilon: number) =>
  Math.abs(from - to) < epsilon ? to : to + (from - to) * Math.exp(-rate * dt)

type BackgroundProps = { mastheadClassName?: string; tone?: SkyTone }

export default function OutrunHeroBackground({ mastheadClassName, tone = "sunset" }: BackgroundProps) {
  const shade = useRef<HTMLDivElement>(null)
  const sky = useRef<HTMLCanvasElement>(null)
  const grid = useRef<HTMLCanvasElement>(null)
  const { paused } = useAmbientMotion()

  useEffect(() => {
    const canvas = sky.current
    const surface = grid.current
    const brush = canvas?.getContext("2d", { alpha: false })
    if (!canvas || !surface || !brush) return

    const mobile = window.matchMedia("(max-width: 768px), (pointer: coarse)")
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)")
    const stacked = window.matchMedia(MOBILE_LAYOUT)
    let highway: Highway
    let paint: ReturnType<typeof createLandscape>
    let w = 0,
      h = 0,
      projection = 0,
      dpr = 1,
      scrollRange = 1
    let frame = 0,
      previous = 0,
      deadline = 0,
      seconds = 0,
      lastSky = 0
    let progress = 0,
      speed = 0,
      impulse = 0,
      travel = 0
    let mouseX = 0,
      mouseY = 0,
      targetX = 0,
      targetY = 0
    let y = window.scrollY,
      lastY = y
    let cancelled = false,
      dirty = true,
      lost = false

    const measure = () => {
      scrollRange = Math.max(1, document.documentElement.scrollHeight - h)
    }
    const scroll = () => {
      y = window.scrollY
    }
    const position = () => Math.min(1, Math.max(0, y / scrollRange))
    const isStacked = () => !mastheadClassName && stacked.matches
    const view = () => camera(w, h, isStacked(), progress, speed, mouseX, mouseY, projection)
    const resize = () => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      const heightOfSky = skyHeight(height, shade.current?.clientHeight)
      const ratio = mobile.matches ? 1 : Math.min(2, window.devicePixelRatio || 1)
      if (!width || !height || (width === w && height === h && ratio === dpr && projection === heightOfSky)) return
      w = width
      h = height
      dpr = ratio
      projection = heightOfSky
      measure()
      progress = position()
      paint = createLandscape(brush, w, h, dpr, isStacked(), projection, tone)
      highway?.resize(h, dpr, projection)
      paint(view(), seconds, !highway || lost, true)
    }
    surface.hidden = true
    resize()
    window.addEventListener("resize", resize)
    if (paused) return () => window.removeEventListener("resize", resize)

    const dimensions = new ResizeObserver(measure)
    dimensions.observe(document.body)
    const pointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !fine.matches || mobile.matches) return
      targetX = (event.clientX / w - 0.5) * 12
      targetY = (event.clientY / h - 0.5) * 12
    }
    const center = () => {
      targetX = targetY = 0
    }

    // One clock for both surfaces. Retain the fractional frame remainder on
    // high refresh displays and integrate distance in seconds, not rAF ticks.
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      if (now + 0.5 < deadline || !w || !h) return
      const interval = 1000 / (mobile.matches ? 30 : 60)
      deadline = (deadline && now - deadline < interval ? deadline : now) + interval
      const dt = previous ? Math.min(0.08, (now - previous) / 1000) : 0
      previous = now
      seconds += dt
      const velocity = Math.abs(y - lastY) / Math.max(dt * h * 1.7, 1)
      lastY = y
      impulse = Math.max(impulse * Math.exp(-5 * dt), Math.min(1, velocity))
      if (impulse < 0.001) impulse = 0
      // Snap imperceptible residuals instead of repainting the valley for
      // another second after a pointer stops moving.
      const p = approach(progress, position(), 8, dt, 0.0001)
      const boost = approach(speed, impulse, 7, dt, 0.002)
      const dx = approach(mouseX, targetX, 7, dt, 0.06)
      const dy = approach(mouseY, targetY, 7, dt, 0.06)
      dirty ||= p !== progress || boost !== speed || dx !== mouseX || dy !== mouseY
      progress = p
      speed = boost
      mouseX = dx
      mouseY = dy
      travel = (travel + (0.43 + speed * 4.6) * dt) % 1
      const state = view()
      if (dirty || seconds - lastSky >= 1 / 24) {
        paint(state, seconds, !highway || lost, dirty)
        lastSky = seconds
        dirty = false
      }
      if (highway && !lost) {
        highway.draw(state, travel)
        if (surface.hidden) surface.hidden = false
      }
    }
    const visibility = () => {
      cancelAnimationFrame(frame)
      previous = deadline = 0
      lastY = y = window.scrollY
      if (!document.hidden) frame = requestAnimationFrame(tick)
    }
    const contextChange = (event: Event) => {
      lost = event.type === "webglcontextlost"
      surface.hidden = lost
      dirty = true
    }
    const cancelLoad = afterLoadAndIdle(async () => {
      if (typeof WebGL2RenderingContext === "undefined") return
      try {
        const { createHighway } = await import("./outrun/highway")
        if (cancelled) return
        highway = createHighway(surface)
        highway?.resize(h, dpr, projection)
        dirty = true
      } catch {
        // Blocked WebGL or an unavailable chunk: the painted road stays put.
        highway = undefined
      }
    })
    surface.addEventListener("webglcontextlost", contextChange)
    surface.addEventListener("webglcontextrestored", contextChange)
    window.addEventListener("scroll", scroll, { passive: true })
    window.addEventListener("pointermove", pointer, { passive: true })
    document.documentElement.addEventListener("pointerleave", center)
    document.addEventListener("visibilitychange", visibility)
    visibility()
    return () => {
      cancelled = true
      cancelLoad()
      cancelAnimationFrame(frame)
      dimensions.disconnect()
      document.removeEventListener("visibilitychange", visibility)
      document.documentElement.removeEventListener("pointerleave", center)
      window.removeEventListener("pointermove", pointer)
      window.removeEventListener("scroll", scroll)
      window.removeEventListener("resize", resize)
      surface.removeEventListener("webglcontextlost", contextChange)
      surface.removeEventListener("webglcontextrestored", contextChange)
      highway?.dispose()
    }
  }, [paused, mastheadClassName, tone])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-outrun-night">
      <canvas ref={sky} className="absolute inset-0 size-full" />
      <canvas ref={grid} className="absolute inset-x-0 bottom-0 w-full" />
      {mastheadClassName && <div ref={shade} className={mastheadClassName} />}
    </div>
  )
}
