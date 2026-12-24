import type { AppThemeKind } from "@/hooks/use-app-theme"
import { pickThemeValue } from "@/lib/theme-styles"

export function getClasses(themeKind: AppThemeKind) {
  return {
    root: pickThemeValue(themeKind, {
      outrun: "border-outrun-cyan/25 bg-linear-to-b from-outrun-night/30 via-outrun-night/80 to-outrun-night/20",
      dark: "border-sky-900/30 bg-slate-950/85 backdrop-blur-md",
      light: "border-sky-200 bg-white/90 backdrop-blur-md",
    }),
    text: pickThemeValue(themeKind, {
      outrun: "text-outrun-mist", dark: "text-sky-300", light: "text-sky-700",
    }),
    icon: pickThemeValue(themeKind, {
      outrun: "text-outrun-cyan hover:text-outrun-rose",
      dark: "text-sky-300 hover:text-white",
      light: "text-sky-700 hover:text-sky-900",
    }),
    code: pickThemeValue(themeKind, {
      outrun: "text-outrun-muted", dark: "text-sky-300", light: "text-sky-700",
    }),
  }
}
