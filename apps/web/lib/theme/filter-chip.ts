import { cva } from "class-variance-authority"
import type { AppThemeKind } from "@/hooks/use-app-theme"
import { isOutrunTheme, pickThemeValue } from "@/lib/theme-styles"

const chipVariants = cva(
  "inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2",
  {
    variants: {
      tone: {
        outrun: "focus-visible:ring-outrun-cyan",
        dark: "focus-visible:ring-sky-300/60",
        light: "focus-visible:ring-sky-500/50",
      },
      state: {
        active: "",
        inactive: "",
      },
    },
    compoundVariants: [
      { tone: "outrun", state: "active", className: "border-outrun-pink/75 bg-outrun-magenta/30 text-outrun-ice" },
      { tone: "dark", state: "active", className: "border-sky-300/70 bg-sky-500/25 text-sky-50" },
      { tone: "light", state: "active", className: "border-sky-600 bg-sky-600 text-white" },
      { tone: "outrun", state: "inactive", className: "border-outrun-pink/40 text-outrun-rose hover:bg-outrun-pink/10" },
      { tone: "dark", state: "inactive", className: "border-sky-500/30 text-sky-200 hover:bg-sky-500/10" },
      { tone: "light", state: "inactive", className: "border-sky-300 bg-white/70 text-sky-700 hover:bg-sky-100" },
    ],
  },
)

const triggerVariants = cva(
  "inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-sm whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2",
  {
    variants: {
      tone: {
        outrun: "focus-visible:ring-outrun-cyan",
        dark: "focus-visible:ring-sky-300/60",
        light: "focus-visible:ring-sky-500/50",
      },
      state: {
        active: "",
        inactive: "",
      },
    },
    compoundVariants: [
      { tone: "outrun", state: "active", className: "border-outrun-pink/75 bg-outrun-magenta/30 text-outrun-ice" },
      { tone: "dark", state: "active", className: "border-sky-300/70 bg-sky-500/25 text-sky-50" },
      { tone: "light", state: "active", className: "border-sky-600 bg-sky-100 text-sky-900" },
      { tone: "outrun", state: "inactive", className: "border-outrun-cyan/35 bg-outrun-night/60 text-outrun-ice hover:bg-outrun-pink/10" },
      { tone: "dark", state: "inactive", className: "border-sky-500/35 bg-slate-950/40 text-sky-100 hover:bg-sky-500/10" },
      { tone: "light", state: "inactive", className: "border-sky-300 bg-white text-sky-800 hover:bg-sky-50" },
    ],
  },
)

export function getFilterChipClass(themeKind: AppThemeKind, active: boolean): string {
  return chipVariants({ tone: themeKind, state: active ? "active" : "inactive" })
}

export function getFilterTriggerClass(themeKind: AppThemeKind, active: boolean): string {
  return triggerVariants({ tone: themeKind, state: active ? "active" : "inactive" })
}

export function getFilterTextClasses(themeKind: AppThemeKind) {
  return {
    label: pickThemeValue(themeKind, {
      outrun: "text-outrun-cyan/90",
      dark: "text-sky-300/90",
      light: "text-sky-700",
    }),
    count: pickThemeValue(themeKind, {
      outrun: "text-outrun-ice/70",
      dark: "text-sky-200/70",
      light: "text-sky-600",
    }),
    input: pickThemeValue(themeKind, {
      outrun: "border-outrun-cyan/50 bg-outrun-night/60 text-outrun-ice placeholder:text-outrun-muted focus-visible:ring-outrun-cyan",
      dark: "border-sky-500/35 bg-slate-950/40 text-sky-50 placeholder:text-sky-200/50 focus-visible:ring-sky-300/60",
      light: "border-sky-300 bg-white text-sky-900 placeholder:text-sky-500 focus-visible:ring-sky-500/50",
    }),
    menu: pickThemeValue(themeKind, {
      outrun: "border-outrun-cyan/35 bg-outrun-night text-outrun-ice",
      dark: "border-sky-500/40 bg-slate-950 text-sky-50",
      light: "border-sky-200 bg-white text-sky-900",
    }),
    item: pickThemeValue(themeKind, {
      outrun: "focus:bg-outrun-cyan/15 focus:text-outrun-ice",
      dark: "focus:bg-sky-500/20 focus:text-sky-50",
      light: "focus:bg-sky-100 focus:text-sky-900",
    }),
    isOutrun: isOutrunTheme(themeKind),
  }
}
