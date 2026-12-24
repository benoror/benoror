"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { TooltipProvider } from "@workspace/ui/components/tooltip"
import { AmbientMotionProvider } from "./ambient-motion"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider>
      <NextThemesProvider
        attribute="class"
        defaultTheme="system"
        themes={["light", "dark", "outrun", "system"]}
        enableSystem
        disableTransitionOnChange
        enableColorScheme
      >
        <AmbientMotionProvider>{children}</AmbientMotionProvider>
      </NextThemesProvider>
    </TooltipProvider>
  )
}
