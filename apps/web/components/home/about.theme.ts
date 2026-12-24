import type { AppThemeKind } from "@/hooks/use-app-theme"
import { pickThemeValue } from "@/lib/theme-styles"
import { getGlassPanelClass } from "@/lib/theme/tokens"

export function getClasses(themeKind: AppThemeKind) {
  return {
    panel: getGlassPanelClass(themeKind),
    heading: pickThemeValue(themeKind, {
      outrun: "text-outrun-ice", dark: "text-sky-100", light: "text-sky-900",
    }),
    body: pickThemeValue(themeKind, {
      outrun: "text-outrun-mist", dark: "text-sky-200", light: "text-sky-700",
    }),
    link: pickThemeValue(themeKind, {
      outrun: "text-outrun-cyan decoration-outrun-cyan/40 hover:text-outrun-rose hover:decoration-outrun-pink",
      dark: "text-sky-100 hover:text-white",
      light: "text-sky-800 hover:text-sky-950",
    }),
    linkFocus: pickThemeValue(themeKind, {
      outrun: "focus-visible:ring-outrun-cyan",
      dark: "focus-visible:ring-sky-300/60",
      light: "focus-visible:ring-sky-500/50",
    }),
  }
}
