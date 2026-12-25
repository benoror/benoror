"use client"

import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react"

const query = "(prefers-reduced-motion: reduce)"
const subscribe = (notify: () => void) => {
  const media = window.matchMedia(query)
  media.addEventListener("change", notify)
  return () => media.removeEventListener("change", notify)
}
const reduced = () => window.matchMedia(query).matches
const still = () => true

const AmbientMotion = createContext({
  paused: true,
  toggle: () => {},
})

export function AmbientMotionProvider({ children }: { children: ReactNode }) {
  const prefersStill = useSyncExternalStore(subscribe, reduced, still)
  const [paused, setPaused] = useState(false)
  return (
    <AmbientMotion.Provider
      value={{
        paused: paused || prefersStill,
        toggle: () => setPaused((value) => !value),
      }}
    >
      {children}
    </AmbientMotion.Provider>
  )
}

export const useAmbientMotion = () => useContext(AmbientMotion)
