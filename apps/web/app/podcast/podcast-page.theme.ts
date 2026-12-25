import type { AppThemeKind } from "@/hooks/use-app-theme";
import {
  isOutrunTheme,
  pickThemeValue,
} from "@/lib/theme-styles";
import { getGlassPanelClass } from "@/lib/theme/tokens";

export function getClasses(themeKind: AppThemeKind) {
  return {
    showOutrunGrid: isOutrunTheme(themeKind),
    page: pickThemeValue(themeKind, {
      outrun: "",
      dark: "bg-gradient-to-b from-slate-950 via-sky-950/20 to-slate-950",
      light: "bg-gradient-to-b from-white via-sky-50 to-blue-50",
    }),
    panel: getGlassPanelClass(themeKind, "regular"),
    heading: pickThemeValue(themeKind, {
      outrun: "text-outrun-ice",
      dark: "text-sky-100",
      light: "text-sky-950",
    }),
    headingAccent: pickThemeValue(themeKind, {
      outrun: "drop-shadow-[0_0_18px_color-mix(in_srgb,var(--outrun-cyan)_20%,transparent)]",
      dark: "",
      light: "",
    }),
    body: pickThemeValue(themeKind, {
      outrun: "text-outrun-mist",
      dark: "text-sky-200/90",
      light: "text-sky-800",
    }),
    meta: pickThemeValue(themeKind, {
      outrun: "text-outrun-muted",
      dark: "text-sky-300/80",
      light: "text-sky-700",
    }),
    link: pickThemeValue(themeKind, {
      outrun: "text-outrun-cyan hover:text-outrun-rose",
      dark: "text-sky-100 hover:text-white",
      light: "text-sky-800 hover:text-sky-950",
    }),
    linkFocus: pickThemeValue(themeKind, {
      outrun: "focus-visible:ring-outrun-cyan",
      dark: "focus-visible:ring-sky-300/60",
      light: "focus-visible:ring-sky-500/50",
    }),
    card: pickThemeValue(themeKind, {
      outrun: "border-outrun-violet/20 bg-linear-to-br from-outrun-pink/10 via-outrun-dusk/75 to-outrun-night/65",
      dark: "border-sky-600/25 bg-sky-950/20",
      light: "border-sky-200/80 bg-white/80",
    }),
    chip: pickThemeValue(themeKind, {
      outrun:
        "border-outrun-cyan/20 bg-outrun-night/55 text-outrun-ice [&_svg]:text-outrun-cyan hover:border-outrun-pink/70 hover:bg-outrun-magenta/25",
      dark: "border-sky-500/30 bg-sky-950/30 text-sky-100 hover:border-sky-300/60 hover:bg-sky-900/40",
      light:
        "border-sky-200 bg-white/90 text-sky-800 hover:border-sky-400 hover:bg-sky-50",
    }),
    coverRing: pickThemeValue(themeKind, {
      outrun: "ring-outrun-cyan/40 shadow-[0_10px_45px_rgba(75,114,255,0.31)]",
      dark: "ring-sky-500/30 shadow-[0_24px_70px_rgba(2,132,199,0.18)]",
      light: "ring-sky-200 shadow-[0_24px_70px_rgba(15,23,42,0.18)]",
    }),
  };
}
