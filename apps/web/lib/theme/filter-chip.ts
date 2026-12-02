import { cva } from "class-variance-authority"
import type { AppThemeKind } from "@/hooks/use-app-theme"
import { isOutrunTheme, pickThemeValue } from "@/lib/theme-styles"

const chipVariants = cva(
  "inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2",
  {
    variants: {
      tone: {
        outrun: "focus-visible:ring-cyan-300/60",
        dark: "focus-visible:ring-sky-300/60",
        light: "focus-visible:ring-sky-500/50",
      },
      state: {
        active: "",
        inactive: "",
      },
    },
    compoundVariants: [
      { tone: "outrun", state: "active", className: "border-cyan-300/70 bg-cyan-400/20 text-cyan-50" },
      { tone: "dark", state: "active", className: "border-sky-300/70 bg-sky-500/25 text-sky-50" },
      { tone: "light", state: "active", className: "border-sky-600 bg-sky-600 text-white" },
      { tone: "outrun", state: "inactive", className: "border-cyan-400/30 text-cyan-200 hover:bg-cyan-400/10" },
      { tone: "dark", state: "inactive", className: "border-sky-500/30 text-sky-200 hover:bg-sky-500/10" },
      { tone: "light", state: "inactive", className: "border-sky-300 bg-white/70 text-sky-700 hover:bg-sky-100" },
    ],
  },
)

export function getFilterChipClass(themeKind: AppThemeKind, active: boolean): string {
  return chipVariants({ tone: themeKind, state: active ? "active" : "inactive" })
}

export function getFilterTextClasses(themeKind: AppThemeKind) {
  return {
    label: pickThemeValue(themeKind, {
      outrun: "text-cyan-300/90",
      dark: "text-sky-300/90",
      light: "text-sky-700",
    }),
    count: pickThemeValue(themeKind, {
      outrun: "text-cyan-100/70",
      dark: "text-sky-200/70",
      light: "text-sky-600",
    }),
    input: pickThemeValue(themeKind, {
      outrun: "border-cyan-400/35 bg-slate-950/60 text-cyan-50 placeholder:text-cyan-200/50 focus-visible:ring-cyan-300/60",
      dark: "border-sky-500/35 bg-slate-950/40 text-sky-50 placeholder:text-sky-200/50 focus-visible:ring-sky-300/60",
      light: "border-sky-300 bg-white text-sky-900 placeholder:text-sky-500 focus-visible:ring-sky-500/50",
    }),
    isOutrun: isOutrunTheme(themeKind),
  }
}
