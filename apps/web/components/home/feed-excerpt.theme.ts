import type { AppThemeKind } from "@/hooks/use-app-theme"
import { pickThemeValue } from "@/lib/theme-styles"
import { getClasses as getPanelClasses } from "./about.theme"

export function getClasses(themeKind: AppThemeKind) {
  return {
    ...getPanelClasses(themeKind),
    source: pickThemeValue(themeKind, {
      outrun: "text-outrun-cyan", dark: "text-sky-300/80", light: "text-sky-700",
    }),
    linkHover: pickThemeValue(themeKind, {
      outrun: "hover:text-outrun-rose", dark: "hover:text-sky-300", light: "hover:text-sky-900",
    }),
    separator: pickThemeValue(themeKind, {
      outrun: "border-outrun-cyan/20",
      dark: "border-sky-700/35",
      light: "border-sky-200/70",
    }),
  }
}
