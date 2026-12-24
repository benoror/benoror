"use client"

import { useEffect, useState } from "react"
import { useAmbientMotion } from "../ambient-motion"

export function usePromptCarousel(prompts: string[], enabled: boolean) {
  const [index, setIndex] = useState(0)
  const { paused } = useAmbientMotion()

  // Rotate complete suggestions rather than shifting the caret on each letter.
  useEffect(() => {
    if (!enabled || paused || prompts.length < 2) return
    let timer: number
    const sync = () => {
      window.clearInterval(timer)
      if (!document.hidden) {
        timer = window.setInterval(() => setIndex(i => (i + 1) % prompts.length), 6000)
      }
    }
    sync()
    document.addEventListener("visibilitychange", sync)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [enabled, paused, prompts.length])

  return prompts[index] ?? prompts[0]
}
