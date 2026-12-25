import type { AppThemeKind } from "@/hooks/use-app-theme"
import { isOutrunTheme, pickThemeValue } from "@/lib/theme-styles"

export function getClasses(themeKind: AppThemeKind) {
  return {
    showOutrunGrid: isOutrunTheme(themeKind),
    section: pickThemeValue(themeKind, {
      outrun: "",
      dark: "bg-gradient-to-b from-black via-sky-950/20 to-black",
      light: "bg-gradient-to-b from-white via-sky-50 to-blue-50",
    }),
    subtitle: pickThemeValue(themeKind, {
      outrun: "text-outrun-ice",
      dark: "text-sky-200/90",
      light: "text-sky-700",
    }),
    primaryButton: pickThemeValue(themeKind, {
      outrun: "bg-outrun-cyan border-outrun-cyan text-outrun-night hover:bg-outrun-ice hover:border-outrun-ice",
      dark: "bg-sky-700 hover:bg-sky-800 border-sky-300/35 text-white",
      light: "bg-sky-700/95 hover:bg-sky-700 border-sky-500/40 text-white",
    }),
    secondaryButton: pickThemeValue(themeKind, {
      outrun: "border-outrun-cyan/50 bg-outrun-night/85 hover:border-outrun-pink hover:text-outrun-rose text-outrun-ice",
      dark: "border-sky-300/45 bg-slate-950/70 hover:bg-slate-900/80 text-sky-100",
      light: "border-sky-500/35 bg-white/90 hover:bg-white text-sky-900",
    }),
    socialIcon: pickThemeValue(themeKind, {
      outrun: "text-outrun-mist hover:text-outrun-rose",
      dark: "text-sky-300 hover:text-white",
      light: "text-sky-700 hover:text-sky-900",
    }),
    socialPanel: pickThemeValue(themeKind, {
      outrun: "",
      dark: "rounded-2xl px-4 py-3 bg-slate-950/70 border border-sky-300/20 backdrop-blur-md",
      light: "rounded-2xl px-4 py-3 bg-white/90 border border-sky-200/80 backdrop-blur-md shadow-[0_10px_30px_rgba(15,23,42,0.10)]",
    }),
  }
}
