import type { AppThemeKind } from "@/hooks/use-app-theme"
import { isOutrunTheme, pickThemeValue } from "@/lib/theme-styles"

export function getClasses(themeKind: AppThemeKind) {
  const isOutrun = isOutrunTheme(themeKind)

  return {
    root: pickThemeValue(themeKind, {
      outrun: "bg-gradient-to-br from-outrun-night/90 via-outrun-dusk/85 to-outrun-dusk/80 border-outrun-cyan/35 shadow-[0_16px_40px_rgba(2,12,27,0.65)]",
      dark: "bg-gradient-to-br from-slate-900 to-sky-950/70 border-sky-700/30 shadow-slate-900/30",
      light: "bg-gradient-to-br from-white to-sky-50/90 border-sky-200 shadow-sky-100/70",
    }),
    badge: pickThemeValue(themeKind, {
      outrun: "bg-outrun-dusk/80 text-outrun-ice border-outrun-pink/50",
      dark: "bg-sky-700/70 text-sky-50 border-sky-400/50",
      light: "bg-sky-100 text-sky-800 border-sky-300",
    }),
    yearBadge: pickThemeValue(themeKind, {
      outrun: "bg-outrun-night/80 text-outrun-ice border-outrun-cyan/35",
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
      outrun: "bg-outrun-dusk/90 text-outrun-ice border border-outrun-cyan/30",
      dark: "bg-sky-800/70 text-sky-100 border border-sky-500/20",
      light: "bg-sky-100 text-sky-700 border border-sky-300",
    }),
    divider: pickThemeValue(themeKind, {
      outrun: "border-outrun-cyan/20",
      dark: "border-sky-700/30",
      light: "border-sky-200",
    }),
    link: pickThemeValue(themeKind, {
      outrun: "text-outrun-mist hover:text-outrun-rose",
      dark: "text-sky-200 hover:text-sky-50",
      light: "text-sky-700 hover:text-sky-900",
    }),
    imageOverlay: pickThemeValue(themeKind, {
      outrun: "bg-gradient-to-t from-outrun-night/95 via-outrun-dusk/60 to-outrun-night/10",
      dark: "bg-gradient-to-t from-sky-900/90 to-transparent",
      light: "bg-gradient-to-t from-sky-900/90 to-transparent",
    }),
    iconWrap: pickThemeValue(themeKind, {
      outrun: "bg-outrun-night/90 border-outrun-cyan/50 ring-outrun-cyan/35",
      dark: "bg-white border-sky-700/30 ring-sky-200",
      light: "bg-white border-sky-700/30 ring-sky-200",
    }),
    body: pickThemeValue(themeKind, {
      outrun: "bg-outrun-night/45 backdrop-blur-md",
      dark: "",
      light: "",
    }),
    hoverShadow: isOutrun ? "0 16px 40px color-mix(in srgb, var(--outrun-pink) 20%, transparent)" : "0 15px 30px rgba(0, 120, 255, 0.3)",
  }
}
