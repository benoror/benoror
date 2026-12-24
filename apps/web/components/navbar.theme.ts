import type { AppThemeKind } from "@/hooks/use-app-theme"
import { pickThemeValue } from "@/lib/theme-styles"

export function getClasses(themeKind: AppThemeKind) {
  return {
    header: (isScrolled: boolean) => isScrolled
      ? pickThemeValue(themeKind, {
        outrun: "bg-outrun-night/98 py-2 border-b border-outrun-cyan/20",
        dark: "bg-slate-950/80 backdrop-blur-md shadow-sm py-2 border-b border-sky-900/40",
        light: "bg-white/85 backdrop-blur-md shadow-sm py-2 border-b border-sky-200/80",
      })
      : "bg-transparent py-4",
    text: pickThemeValue(themeKind, {
      outrun: "text-outrun-ice hover:text-outrun-rose",
      dark: "text-sky-100 hover:text-white",
      light: "text-sky-800 hover:text-sky-900",
    }),
    menuOverlay: pickThemeValue(themeKind, {
      outrun: "bg-outrun-night/98",
      dark: "bg-slate-950/95 backdrop-blur-md",
      light: "bg-white/95 backdrop-blur-md",
    }),
  }
}
