// The scene uses CSS pixels. Only the two backing stores know about DPR.
export const MOBILE_LAYOUT = "(max-width: 879px) and (max-aspect-ratio: 6/5)"
export const GRID_DEPTH = 3.4
export const GRID_HEIGHT = 0.46
export const HORIZON = 0.645
export const valleyX = (stacked: boolean) => (stacked ? 0.5 : 0.716)
export const trackWidth = (stacked: boolean) => (stacked ? 0.23 : 0.16)

// Index pages frame the same view above a shorter masthead. Only the sky
// uses this projection height; the road still extends to the viewport edge.
export function skyHeight(viewport: number, masthead?: number) {
  return masthead ? Math.min(masthead, viewport * 0.88) / HORIZON : viewport
}

export const roadHeight = (viewport: number, sky: number) => Math.ceil(viewport - sky * (1 - GRID_HEIGHT))

export function camera(
  w: number,
  h: number,
  stacked: boolean,
  progress: number,
  boost: number,
  mouseX: number,
  mouseY: number,
  sky = h,
) {
  const t = Math.min(1, progress / 0.84)
  const night = t * t * (3 - 2 * t)
  // Pull out of the valley relatively early, then let the last light linger.
  const rise = 1 - (1 - Math.min(1, progress * 1.65)) ** 3
  const horizon = sky * (HORIZON - 0.046 * progress + 0.009 * boost) + mouseY * 0.38
  const size = stacked ? Math.min(w * 0.255, sky * (sky < 620 ? 0.112 : 0.13)) : Math.min(w * 0.137, sky * 0.208)
  const radius = size * (1 - 0.36 * rise)
  const sunX = w * (valleyX(stacked) + trackWidth(stacked) * rise) + mouseX * 0.5
  const sunY = horizon - radius - sky * (0.01 + 0.14 * rise)
  const vanishingX = sunX - mouseX * 1.5
  const pan = w * (0.095 * progress) - mouseX
  return { w, h, horizon, radius, sunX, sunY, vanishingX, pan, night, mouseX, mouseY }
}

export type Camera = ReturnType<typeof camera>
