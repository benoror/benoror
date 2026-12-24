import type { AppThemeKind } from "@/hooks/use-app-theme"
import { isOutrunTheme, pickThemeValue } from "@/lib/theme-styles"
import { getGlassPanelClass } from "@/lib/theme/tokens"
import { getClasses as getTabClasses } from "./portfolio-tabs.variants"

export function getClasses(themeKind: AppThemeKind) {
  const tabClasses = getTabClasses(themeKind)

  return {
    showOutrunGrid: isOutrunTheme(themeKind),
    page: pickThemeValue(themeKind, {
      outrun: "",
      dark: "bg-gradient-to-b from-slate-950 via-sky-950/20 to-slate-950",
      light: "bg-gradient-to-b from-white via-sky-50 to-blue-50",
    }),
    heading: pickThemeValue(themeKind, {
      outrun: "text-outrun-ice",
      dark: "text-sky-300",
      light: "text-sky-800",
    }),
    tabBorder: pickThemeValue(themeKind, {
      outrun: "border-outrun-cyan/25",
      dark: "border-cyan-400/25",
      light: "border-sky-200",
    }),
    panel: getGlassPanelClass(themeKind, "compact"),
    headingAccent: pickThemeValue(themeKind, {
      outrun: "drop-shadow-[0_0_18px_color-mix(in_srgb,var(--outrun-cyan)_20%,transparent)]",
      dark: "",
      light: "",
    }),
    tab: tabClasses.tab,
    tabCount: tabClasses.tabCount,
    tabIndicator: tabClasses.tabIndicator,
  }
}
