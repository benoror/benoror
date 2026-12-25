import type { AppThemeKind } from "@/hooks/use-app-theme"
import { isOutrunTheme, pickThemeValue } from "@/lib/theme-styles"

export function getClasses(themeKind: AppThemeKind) {
  const isOutrun = isOutrunTheme(themeKind)

  return {
    root: pickThemeValue(themeKind, {
      outrun: "bg-outrun-dusk border-outrun-violet/20 hover:border-outrun-pink/70 focus-within:border-outrun-cyan",
      dark: "backdrop-blur-sm shadow-lg bg-gradient-to-br from-slate-900 to-sky-950/70 border-sky-700/30 shadow-slate-900/30",
      light: "backdrop-blur-sm shadow-lg bg-gradient-to-br from-white to-sky-50/90 border-sky-200 shadow-sky-100/70",
    }),
    badge: pickThemeValue(themeKind, {
      outrun: "text-outrun-rose border-0",
      dark: "bg-sky-700/70 text-sky-50 border-sky-400/50",
      light: "bg-sky-100 text-sky-800 border-sky-300",
    }),
    yearBadge: pickThemeValue(themeKind, {
      outrun: "text-outrun-gold border-0",
      dark: "bg-black/30 text-sky-50 border-none",
      light: "bg-white/80 text-sky-700 border-sky-200",
    }),
    title: pickThemeValue(themeKind, {
      outrun: "text-outrun-ice hover:text-outrun-rose",
      dark: "text-sky-50 hover:text-sky-200",
      light: "text-sky-900 hover:text-sky-700",
    }),
    venue: pickThemeValue(themeKind, {
      outrun: "text-outrun-cyan",
      dark: "text-sky-300",
      light: "text-sky-600",
    }),
    description: pickThemeValue(themeKind, {
      outrun: "text-outrun-mist",
      dark: "text-sky-100",
      light: "text-sky-700",
    }),
    tech: pickThemeValue(themeKind, {
      outrun: "rounded-sm border-0 bg-outrun-violet/10 text-outrun-mist",
      dark: "bg-sky-800/70 text-sky-100 border border-sky-500/20",
      light: "bg-sky-100 text-sky-700 border border-sky-300",
    }),
    divider: pickThemeValue(themeKind, {
      outrun: "border-outrun-violet/15",
      dark: "border-sky-700/30",
      light: "border-sky-200",
    }),
    link: pickThemeValue(themeKind, {
      outrun: "text-outrun-cyan hover:text-outrun-rose",
      dark: "text-sky-200 hover:text-sky-50",
      light: "text-sky-700 hover:text-sky-900",
    }),
    imageOverlay: pickThemeValue(themeKind, {
      outrun: "bg-linear-to-t from-outrun-night/30 via-transparent to-transparent",
      dark: "bg-gradient-to-t from-sky-900/90 to-transparent",
      light: "bg-gradient-to-t from-sky-900/90 to-transparent",
    }),
    iconWrap: pickThemeValue(themeKind, {
      outrun: "bg-outrun-night/95 border-outrun-cyan/35 ring-transparent",
      dark: "bg-white border-sky-700/30 ring-sky-200",
      light: "bg-white border-sky-700/30 ring-sky-200",
    }),
    hoverShadow: isOutrun ? "0 8px 26px rgba(16, 4, 36, 0.36)" : "0 15px 30px rgba(0, 120, 255, 0.3)",
  }
}
