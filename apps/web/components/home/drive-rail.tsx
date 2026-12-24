"use client"

import { useEffect, useRef } from "react"
import styles from "./drive-rail.module.css"

const stops = [
  ["top", "Home"],
  ["about", "About me"],
  ["feed-excerpt", "Recent activity"],
  ["footer", "Footer"],
] as const

export default function DriveRail() {
  const rail = useRef<HTMLElement>(null)
  const fill = useRef<HTMLSpanElement>(null)
  const distance = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1120px) and (min-height: 600px) and (pointer: fine)")
    const nav = rail.current
    const progress = fill.current
    const label = distance.current
    if (!nav || !progress || !label) return
    const anchors = Array.from(nav.querySelectorAll("a"))
    let range = 1
    let offsets: number[] = []
    let active = -1
    const update = () => {
      if (!desktop.matches) return
      const fraction = Math.min(1, Math.max(0, window.scrollY / range))
      progress.style.transform = `scaleY(${fraction})`
      const km = (fraction * 10).toFixed(1).padStart(4, "0")
      if (label.textContent !== km) label.textContent = km
      const index = offsets.filter((stop) => stop <= fraction * range + 2).length - 1
      if (index !== active) {
        anchors[active]?.removeAttribute("aria-current")
        anchors[index]?.setAttribute("aria-current", "location")
        active = index
      }
    }
    // Only measure when layout changes. Native scroll never reads geometry.
    const measure = () => {
      if (!desktop.matches) return
      range = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      offsets = anchors.map((anchor) => {
        const section = document.getElementById(anchor.hash.slice(1))
        if (!section) return range
        const offset = section.offsetTop - parseFloat(getComputedStyle(section).scrollMarginTop)
        return Math.min(range, Math.max(0, offset))
      })
      // Keep the stops separately tappable even when a tall window fits the
      // final section and footer at once.
      const gap = 30 / nav.clientHeight
      let limit = 1
      for (let i = anchors.length - 1; i >= 0; i--) {
        const stop = Math.min(limit, offsets[i]! / range)
        anchors[i]!.style.top = `${stop * 100}%`
        limit = stop - gap
      }
      update()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    measure()
    window.addEventListener("resize", measure)
    window.addEventListener("scroll", update, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", measure)
      window.removeEventListener("scroll", update)
    }
  }, [])

  return (
    <nav ref={rail} aria-label="Page sections" className={styles.rail}>
      <span className={styles.counter} aria-hidden="true">
        <span data-distance ref={distance}>
          00.0
        </span>{" "}
        KM
      </span>
      <span ref={fill} className={styles.fill} />
      {stops.map(([id, name], i) => (
        <a key={id} href={`#${id}`} aria-label={name} title={name}>
          <span>0{i}</span>
        </a>
      ))}
    </nav>
  )
}
