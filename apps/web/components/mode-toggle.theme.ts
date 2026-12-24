import { cva } from "class-variance-authority"
import type { AppThemeKind } from "@/hooks/use-app-theme"

const modeToggleTriggerVariants = cva("rounded-full cursor-pointer", {
  variants: {
    tone: {
      outrun: "text-outrun-rose hover:text-outrun-ice",
      dark: "text-sky-100",
      light: "text-sky-700",
    },
  },
})

export function getClasses(themeKind: AppThemeKind) {
  return {
    trigger: modeToggleTriggerVariants({ tone: themeKind }),
  }
}
