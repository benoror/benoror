"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Shuffle } from "lucide-react"
import { useAmbientMotion } from "../ambient-motion"
import styles from "./home.module.css"

const portraits = [
  "ben-bw.jpeg",
  "cyberpunk.jpg",
  "himekawa5.jpg",
  "1ff66dbc-9c8b-4526-84dc-89d4f46ef8b0.jpg",
  "Gemini_Generated_Image_8mdk0g8mdk0g8mdk.png",
  "himekawa2.jpg",
  "himekawa4.jpg",
]

const HOLD = 10_000

type Swap = { index: number; manual: boolean; ready?: boolean }

export default function Portrait({ cycle }: { cycle: boolean }) {
  const button = useRef<HTMLButtonElement>(null)
  const incoming = useRef<HTMLImageElement>(null)
  const { paused } = useAmbientMotion()
  const [visible, setVisible] = useState(false)
  const [current, setCurrent] = useState(0)
  const [swap, setSwap] = useState<Swap>()

  // Leave the current photo up for a full interval after returning to the
  // hero. A focused button belongs to the visitor, not the timer.
  useEffect(() => {
    const el = button.current
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (!cycle || !el || connection?.saveData || !window.IntersectionObserver) return
    let inView = false
    const sync = () => setVisible(inView && !document.hidden && !el.matches(":hover, :focus"))
    const observer = new IntersectionObserver(([entry]) => {
      inView = (entry?.intersectionRatio ?? 0) >= 0.6
      sync()
    }, { threshold: 0.6 })
    observer.observe(el)
    document.addEventListener("visibilitychange", sync)
    const events = ["mouseenter", "mouseleave", "focus", "blur"]
    events.forEach((event) => el.addEventListener(event, sync))
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", sync)
      events.forEach((event) => el.removeEventListener(event, sync))
    }
  }, [cycle])

  useEffect(() => {
    if (!cycle || paused || !visible) {
      if (swap && !swap.manual) setSwap(undefined)
      return
    }
    if (swap) return
    const timer = window.setTimeout(() => {
      setSwap({ index: (current + 1) % portraits.length, manual: false })
    }, HOLD)
    return () => window.clearTimeout(timer)
  }, [current, cycle, paused, swap, visible])

  // Keep the outgoing image under the new one until Next has decoded it.
  // Reuse the keyed image when it becomes current, including when paused.
  useEffect(() => {
    if (!swap?.ready || !incoming.current) return
    const finish = () => {
      setCurrent(swap.index)
      setSwap(undefined)
    }
    if (paused && !swap.manual) return
    if (paused || !incoming.current.animate) return finish()
    const fade = incoming.current.animate({ opacity: [0, 1] }, {
      duration: swap.manual ? 280 : 600,
      easing: "ease-in-out",
      fill: "forwards",
    })
    fade.onfinish = finish
    return () => {
      fade.onfinish = null
      fade.cancel()
    }
  }, [swap, paused])

  const advance = () => {
    const index = ((swap?.index ?? current) + 1) % portraits.length
    setSwap(index === current ? undefined : { index, manual: true })
  }

  return (
    <button
      ref={button}
      type="button"
      className={styles.portrait}
      aria-label="Next portrait of Ben Orozco"
      title="Next portrait"
      onClick={advance}
    >
      <span className={styles.photo}>
        {(swap ? [current, swap.index] : [current]).map((index) => {
          const waiting = index !== current
          return (
            <Image
              key={index}
              ref={waiting ? incoming : undefined}
              src={`/images/ben/${portraits[index]}`}
              alt={waiting ? "" : "Ben Orozco"}
              fill
              priority={index === 0 && !waiting}
              quality={90}
              sizes="(max-width: 879px) 180px, 280px"
              className="object-cover"
              style={waiting ? { opacity: 0 } : undefined}
              onLoad={waiting ? () => setSwap((s) => s?.index === index ? { ...s, ready: true } : s) : undefined}
              onError={waiting ? () => setSwap(undefined) : undefined}
            />
          )
        })}
      </span>
      <span className={styles.shuffle}>
        <Shuffle size={13} aria-hidden="true" />
      </span>
    </button>
  )
}
