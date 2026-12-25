"use client"

import { cn } from "@workspace/ui/lib/utils"
import { useAmbientMotion } from "../ambient-motion"

export function BlinkingCursor({ className }: { className?: string }) {
  const { paused } = useAmbientMotion()
  if (paused) return null
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block h-4 w-1.5 bg-current align-middle motion-safe:animate-pulse", className)}
    />
  )
}

export default BlinkingCursor
