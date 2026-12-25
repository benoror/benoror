import { GRID_DEPTH, HORIZON, roadHeight, trackWidth, valleyX, type Camera } from "./camera"
import { makeTerrain, randomSequence } from "./terrain"

type Brush = CanvasRenderingContext2D

// The indexes share the home renderer and the same midnight endpoint. Only
// the light at the start of the drive differs, not the geometry or motion.
const palettes = {
  sunset: {
    disc: [0xfff9bd, 0xffcf58, 0xff814c, 0xff316c, 0xfa168d],
    stripe: 0x7c195b, sky: 0xd53567, bloom: 0xff9c53,
  },
  aurora: {
    disc: [0xe8fdff, 0x75f7ff, 0x789dff, 0xb050ff, 0xf532b1],
    stripe: 0x351860, sky: 0x952882, bloom: 0x526dff,
  },
  coral: {
    disc: [0xfff1bd, 0xffae88, 0xff5992, 0xf528ae, 0xa845fe],
    stripe: 0x771458, sky: 0xd42c74, bloom: 0xff7652,
  },
} as const

export type SkyTone = keyof typeof palettes
type Palette = (typeof palettes)[SkyTone]

const FIRST_BAND = 0.25 // Fraction of the solar diameter, measured from the top.

// A shared ramp for the emitting edge of the sky and the road's distant fog.
function mix(day: number, night: number, t: number) {
  const channel = (shift: number) => {
    const a = (day >> shift) & 255
    return Math.round(a + (((night >> shift) & 255) - a) * t)
  }
  return `rgb(${channel(16)} ${channel(8)} ${channel(0)})`
}

function glow(ctx: Brush, x: number, y: number, rx: number, ry: number, color: string) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(rx, ry)
  ctx.globalCompositeOperation = "screen"
  const light = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
  light.addColorStop(0, color)
  light.addColorStop(1, "transparent")
  ctx.fillStyle = light
  ctx.fillRect(-1, -1, 2, 2)
  ctx.restore()
}

// Sparse horizontal cirrus catching the last light above the saddle.
const cirrus = [
  [-1.76, -0.58, 0.83, 1],
  [-1.57, -0.54, 1.02, 2.6],
  [-1.49, -0.51, 0.28, 1],
  [0.61, -0.35, 1.35, 2],
  [1.28, -0.31, 0.56, 1],
  [0.94, 0.05, 0.52, 1.7],
  [-2.5, -0.18, 1.26, 1.4],
  [-1.88, -0.15, 1.16, 2.3],
] as const

function sun(ctx: Brush, { sunX: x, sunY: y, radius: r, night }: Camera, seconds: number, colors: Palette) {
  const top = y - r
  const disc = ctx.createLinearGradient(0, top, 0, y + r)
  disc.addColorStop(0, mix(colors.disc[0], 0xd3eaff, night))
  disc.addColorStop(0.26, mix(colors.disc[1], 0xa494ff, night))
  disc.addColorStop(0.49, mix(colors.disc[2], 0x9551f8, night))
  disc.addColorStop(0.73, mix(colors.disc[3], 0x7335bd, night))
  disc.addColorStop(1, mix(colors.disc[4], 0x402380, night))
  ctx.save()
  ctx.beginPath()
  ctx.arc(x, y, r, 0, 2 * Math.PI)
  ctx.fillStyle = disc
  ctx.fill()
  ctx.clip()
  // Taper both ends of the comb so the last notch hands off to a new
  // hairline without a pop. Keep all six cuts above the skyline.
  ctx.fillStyle = mix(colors.stripe, 0x130e44, night)
  for (let i = 0; i < 6; i++) {
    const phase = ((i + 0.34 + seconds * 0.095) % 6) / 6
    const band = FIRST_BAND + phase * 0.645
    const taper = Math.min(1, phase * 18, (1 - phase) * 18)
    ctx.fillRect(x - r, top + 2 * r * band, 2 * r, r * (0.018 + 0.136 * phase) * taper)
  }
  ctx.restore()
}

// Diffuse gradients have no high-frequency detail. Shade them at a quarter
// of each dimension and reuse the result until the camera changes.
function paintLight(ctx: Brush, view: Camera, colors: Palette) {
  const { w, h, horizon, vanishingX: vx, sunX: x, sunY: y, radius: r, night } = view
  const depth = h - horizon
  const sky = ctx.createLinearGradient(0, 0, 0, horizon)
  sky.addColorStop(0, mix(0x05051e, 0x030414, night))
  sky.addColorStop(0.34, mix(0x191344, 0x090d34, night))
  sky.addColorStop(0.62, mix(0x511669, 0x21134d, night))
  sky.addColorStop(0.86, mix(colors.sky, 0x442984, night))
  sky.addColorStop(1, mix(0xf0c3d9, 0x4a75fa, night))
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, w, h)
  ctx.globalAlpha = 0.64 - 0.28 * night
  glow(ctx, x, y, 3.8 * r, 2.4 * r, mix(0xf33c87, 0x4728a4, night))
  ctx.globalAlpha = 0.85 - 0.28 * night
  glow(ctx, x, y, 1.7 * r, 1.7 * r, mix(colors.bloom, 0x775dff, night))
  ctx.globalAlpha = 1
  ctx.save()
  ctx.beginPath()
  ctx.rect(0, horizon, w, depth)
  ctx.clip()
  const floor = ctx.createLinearGradient(0, horizon, 0, h)
  floor.addColorStop(0, mix(0xf0c3d9, 0x4a75fa, night))
  floor.addColorStop(0.018, mix(0x782566, 0x35247c, night))
  floor.addColorStop(0.11, mix(0x231449, 0x171449, night))
  floor.addColorStop(0.44, "#0c0a2d")
  floor.addColorStop(1, "#04051a")
  ctx.fillStyle = floor
  ctx.fillRect(0, 0, w, h)
  ctx.globalAlpha = 0.38 - 0.12 * night
  glow(ctx, vx, horizon, r * 2.1, depth * 1.12, mix(0xfa2f91, 0x6c4bff, night))
  ctx.globalAlpha = 1
  glow(ctx, vx, horizon, r * 0.62, depth * 0.73, `rgba(255,94,142,${0.5 - night * 0.47})`)
  ctx.restore()
}

// Project the stationary rays once. The camera translates their common origin;
// only the transverse lines need to be reprojected as we travel forward.
function makeRays(w: number, h: number, dpr: number, stacked: boolean, sky: number) {
  const pad = Math.ceil(w * trackWidth(stacked)) + 12
  const origin = Math.ceil(w * valleyX(stacked)) + pad
  const width = w + pad + 12
  const height = roadHeight(h, sky)
  const canvas = document.createElement("canvas")
  canvas.width = Math.ceil(width * dpr)
  canvas.height = Math.ceil(height * dpr)
  const ctx = canvas.getContext("2d")!
  ctx.scale(dpr, dpr)
  const depth = h - sky * HORIZON
  const pitch = Math.max(86, Math.min(w * 0.142, depth * 0.68))
  const rays = ctx.createLinearGradient(0, 0, 0, depth)
  rays.addColorStop(0.06, "transparent")
  rays.addColorStop(0.18, "#9c65ff50")
  rays.addColorStop(0.44, "#477cffac")
  rays.addColorStop(1, "#238dff59")
  ctx.strokeStyle = rays
  ctx.lineWidth = 1.15
  const count = Math.ceil(w / (pitch * 0.08))
  for (let i = -count; i < count; i++) {
    ctx.moveTo(origin, 0)
    ctx.lineTo(origin + ((i + 0.5) * pitch * height) / depth, height)
  }
  ctx.stroke()
  return (brush: Brush, view: Camera) => {
    const { horizon, vanishingX: vx, night } = view
    brush.drawImage(canvas, vx - origin, horizon, width, height)
    brush.strokeStyle = `rgba(255,55,151,${0.58 - night * 0.32})`
    brush.beginPath()
    for (const sign of [-1, 1]) {
      brush.moveTo(vx, horizon)
      brush.lineTo(vx + (sign * pitch * 0.5 * height) / depth, horizon + height)
    }
    brush.stroke()
  }
}

function staticRows(ctx: Brush, { w, h, horizon, vanishingX: vx }: Camera) {
  const depth = h - horizon
  const rows = ctx.createLinearGradient(0, 0, w, 0)
  rows.addColorStop(0, "#42a2ff")
  rows.addColorStop(Math.max(0, vx / w - 0.18), "#429aff")
  rows.addColorStop(vx / w, "#ff458f")
  rows.addColorStop(1, "#4dbbff")
  ctx.fillStyle = rows
  for (let z = Math.ceil(GRID_DEPTH); z < 48; z++) {
    const d = GRID_DEPTH / z
    ctx.globalAlpha = Math.min(1, (d - 0.07) * 4) * (0.89 - 0.43 * d)
    ctx.fillRect(0, horizon + depth * d, w, 1.2)
  }
  ctx.globalAlpha = 1
}

export function createLandscape(
  ctx: Brush, w: number, h: number, dpr: number, stacked: boolean, sky: number, tone: SkyTone,
) {
  const colors = palettes[tone]
  ctx.canvas.width = Math.round(w * dpr)
  ctx.canvas.height = Math.round(h * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  const terrain = makeTerrain(w, sky, dpr, stacked)
  const rays = makeRays(w, h, dpr, stacked, sky)
  const lighting = document.createElement("canvas")
  lighting.width = Math.ceil(w / 4)
  lighting.height = Math.ceil(h / 4)
  const light = lighting.getContext("2d", { alpha: false })!
  light.scale(lighting.width / w, lighting.height / h)

  // Batch the starfield by intensity rather than submitting hundreds of
  // separate tiny draw calls for each mouse movement.
  const random = randomSequence(23)
  const stars = Array.from({ length: 5 }, () => new Path2D())
  for (let i = 0; i < Math.min(430, (w * sky) / 3350); i++) {
    const x = random() * w
    const y = random() * sky * 0.54
    const size = 0.55 + random() ** 4 * 1.65
    const intensity = Math.min(1, size * 0.5) * (1 - y / (sky * HORIZON))
    const bucket = stars[Math.floor(4.99 * intensity)]!
    bucket.rect(x, y, size, size)
    if (size > 2) {
      bucket.rect(x + 0.6, y - 3, 0.8, 8)
      bucket.rect(x - 2, y + 0.6, 6, 0.8)
    }
  }
  let streakVisible = false

  return (view: Camera, seconds: number, fallback: boolean, cameraMoved: boolean) => {
    const { horizon, radius: r, sunX: x, sunY: y, pan, mouseX, mouseY, night } = view
    const streak = ((seconds + 15) % 29) / 1.25
    const full = cameraMoved || streak < 1 || streakVisible
    streakVisible = streak < 1
    ctx.save()
    if (!full) {
      // At cruise only the comb moves. Include the full travel of the first
      // notch, plus one antialiasing pixel, so it can't leave a stationary seam.
      const top = Math.floor(y - r + 2 * r * FIRST_BAND) - 1
      ctx.beginPath()
      ctx.rect(Math.floor(x - r) - 1, top, Math.ceil(2 * r) + 3, Math.ceil(y + r) - top + 1)
      ctx.clip()
    }
    if (cameraMoved) paintLight(light, view, colors)
    ctx.drawImage(lighting, 0, 0, w, h)
    ctx.save()
    ctx.translate(mouseX + pan * 0.12, mouseY - 22 * night)
    ctx.fillStyle = "#e4f2ff"
    stars.forEach((path, i) => {
      ctx.globalAlpha = Math.min(1, 0.12 + i * 0.2 + night * 0.13)
      ctx.fill(path)
    })
    ctx.restore()
    if (streakVisible) {
      const a = (0.85 - streak * 0.34) * w
      const b = (0.08 + streak * 0.19) * sky
      const tail = ctx.createLinearGradient(a, b, a + w * 0.11, b - sky * 0.061)
      tail.addColorStop(0, "#dfedff")
      tail.addColorStop(1, "transparent")
      ctx.globalAlpha = 0.83 * Math.sin(streak * Math.PI)
      ctx.strokeStyle = tail
      ctx.beginPath()
      ctx.moveTo(a, b)
      ctx.lineTo(a + w * 0.11, b - sky * 0.061)
      ctx.stroke()
    }
    ctx.globalAlpha = 0.28 * (1 - night)
    for (const [dx, dy, length, thickness] of cirrus) {
      const left = x + dx * r - pan * 0.22
      const band = ctx.createLinearGradient(left, 0, left + length * r, 0)
      band.addColorStop(0, "#ff769400")
      band.addColorStop(0.5, "#ff94a7")
      band.addColorStop(1, "#ff769400")
      ctx.fillStyle = band
      ctx.fillRect(left, y + dy * r, length * r, thickness)
    }
    ctx.globalAlpha = 1
    sun(ctx, view, seconds, colors)
    // The cached silhouette and ray strips are already at the output DPR.
    // Keep their single-pixel highlights crisp instead of resampling them.
    ctx.imageSmoothingEnabled = false
    terrain(ctx, horizon, pan)
    if (night > 0) {
      const dusk = ctx.createLinearGradient(0, horizon - sky * 0.31, 0, horizon)
      dusk.addColorStop(0, "transparent")
      dusk.addColorStop(0.7, "#050835")
      ctx.globalAlpha = night * 0.75
      ctx.fillStyle = dusk
      ctx.fillRect(0, horizon - sky * 0.31, w, sky * 0.31)
      ctx.globalAlpha = 1
    }
    if (full) {
      rays(ctx, view)
      if (fallback) staticRows(ctx, view)
      ctx.fillStyle = mix(0xf0c3d9, 0x4a75fa, night)
      ctx.globalAlpha = 0.65
      ctx.fillRect(0, horizon + 1, w, 1.15)
      ctx.globalAlpha = 1
    }
    glow(ctx, x, horizon, r * 2.55, 0.066 * sky, mix(0xff6c9e, 0x4245c9, night))
    glow(ctx, x, horizon, r * 1.55, 0.016 * sky, mix(0xffdbaf, 0x698efa, night))
    ctx.restore()
  }
}
