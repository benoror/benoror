type Device = {
  hardwareConcurrency?: number
  deviceMemory?: number
  connection?: { saveData?: boolean; effectiveType?: string }
}

type ThemeStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">

/**
 * Runs before next-themes reads storage, so the first paint and the hydrated
 * hero have the same geometry. Keep this function self-contained: like the
 * next-themes initializer, it is serialized into the server-rendered HTML.
 */
export function resolveBootstrapTheme(storage: ThemeStorage, nav: Device): "outrun" | null {
  const policyVersion = "2"
  if (storage.getItem("theme-policy") !== policyVersion) {
    storage.setItem("theme-policy", policyVersion)
    // The previous policy could persist a temporary low-end downgrade.
    if (storage.getItem("theme") === "system") storage.removeItem("theme")
  }
  if (storage.getItem("theme")) return null

  const deviceMemory = nav.deviceMemory
  const cores = nav.hardwareConcurrency ?? 8
  const saveData = Boolean(nav.connection?.saveData)
  const effectiveType = nav.connection?.effectiveType ?? ""
  const verySlowConnection = ["slow-2g", "2g"].includes(effectiveType)
  const lowMemory = typeof deviceMemory === "number" && deviceMemory <= 2
  const lowCpuAndMemory = typeof deviceMemory === "number" && deviceMemory <= 4 && cores <= 2

  // Never persist the downgrade: re-evaluate on the next unconstrained visit.
  return saveData || verySlowConnection || lowMemory || lowCpuAndMemory ? null : "outrun"
}

// With storage disabled the provider's system default still works.
export const themeBootstrapScript = `try{const theme=(${resolveBootstrapTheme.toString()})(localStorage,navigator);if(theme)localStorage.setItem("theme",theme)}catch{}`
