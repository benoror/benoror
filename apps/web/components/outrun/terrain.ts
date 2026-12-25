import { valleyX } from "./camera"
import { antenna, drawSanPedro, sierraMadre, silla } from "./monterrey"

// Stable detail on resize and in the still frame. No random work in the render loop.
export function randomSequence(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

type Point = [x: number, y: number]

export function makeTerrain(w: number, h: number, dpr: number, stacked: boolean) {
  const random = randomSequence(71)
  const pad = Math.ceil(w * 0.12) + 16
  const width = w + 2 * pad
  const center = w * valleyX(stacked)
  const span = Math.min(w * (stacked ? 1.6 : 1), h * 2.35)
  const height = Math.ceil(Math.min(h * 0.28, span * 0.2))
  const layer = () => {
    const canvas = document.createElement("canvas")
    canvas.width = Math.ceil(width * dpr)
    canvas.height = Math.ceil((height + 2) * dpr)
    const ctx = canvas.getContext("2d")!
    ctx.setTransform(dpr, 0, 0, dpr, pad * dpr, height * dpr)
    return ctx
  }
  const ridges = layer()
  const city = layer()

  // Keep the landmarks legible at phone scale. Add texture between
  // anchor points only, then split the shaded faces along the same vertices.
  const ridge = (profile: typeof silla, top: string, base: string, rim: string) => {
    const crest: Point[] = [[-pad, -height * profile[0]![1] / 100]]
    for (let i = 1; i < profile.length; i++) {
      const [x, y] = profile[i - 1]!
      const [endX, endY] = profile[i]!
      const steps = Math.ceil(((endX - x) * span) / 5000)
      for (let n = 1; n <= steps; n++) {
        const a = n / steps
        const px = center + (span * (x + (endX - x) * a)) / 1000
        const py = y + (endY - y) * a + (n === steps ? 0 : (random() - 0.5) * 1.7)
        crest.push([px, (-height * py) / 100])
      }
    }
    crest.push([w + pad, crest.at(-1)![1]])
    const shade = ridges.createLinearGradient(0, -height, 0, 0)
    shade.addColorStop(0, top)
    shade.addColorStop(1, base)
    const outline = new Path2D()
    outline.moveTo(-pad, 0)
    for (const [x, y] of crest) outline.lineTo(x, y)
    outline.lineTo(w + pad, 0)
    ridges.fillStyle = shade
    ridges.fill(outline)
    ridges.save()
    ridges.clip(outline)
    for (let i = 1; i < crest.length - 3; i += 3) {
      const [x, y] = crest[i]!
      const [x2, y2] = crest[i + 3]!
      const foot = x + ((random() - 0.5) * 0.64 + (x < center ? -0.12 : 0.38)) * y
      ridges.beginPath()
      ridges.moveTo(x, y)
      ridges.lineTo(x2, y2)
      ridges.lineTo(foot, 0)
      ridges.fillStyle = y < y2 ? "#ff69ab19" : "#08093738"
      ridges.fill()
    }
    ridges.restore()
    ridges.strokeStyle = rim
    ridges.lineWidth = 1.15
    ridges.stroke(outline)
  }
  ridge(sierraMadre, "#421967", "#fc6299", "#ffb0c8c7")
  ridge(silla, "#14104a", "#a03079", "#ff87ad")
  const mast = center + span * antenna[0] / 1000
  const shoulder = -height * antenna[1] / 100
  ridges.fillStyle = "#351550"
  ridges.fillRect(mast, shoulder - height * 0.06, 1.4, height * 0.075)
  ridges.fillStyle = "#ffe2b9"
  ridges.fillRect(mast - 0.4, shoulder - height * 0.06, 2, 2)

  // Lit side, antenna, roof, then individual strips of occupied windows.
  const tower = (x: number, size: number, rise: number, near: boolean, spire: boolean) => {
    const left = x < center
    const edge = left ? x + size - 1 : x
    const accent = random() < 0.62 ? "#ff63a9" : "#5bd5ff"
    city.fillStyle = near ? "#100f38" : "#452060"
    city.fillRect(x, -rise, size, rise + 1)
    city.fillRect(x + size * 0.16, -rise - 3, size * 0.58, 5)
    city.fillStyle = near ? "#291449" : "#722766"
    city.fillRect(left ? x + size * 0.68 : x, -rise, size * 0.32, rise)
    city.fillStyle = near ? "#e64899a6" : "#ff83b080"
    city.fillRect(edge, -rise, 1, rise * 0.73)
    city.fillRect(x, -rise, size, 0.9)
    if (spire) {
      const mast = x + size * 0.46
      const tip = -rise * 1.25
      city.fillStyle = "#18113c"
      city.fillRect(mast - size * 0.19, -rise * 1.09, size * 0.38, rise * 0.1)
      city.fillRect(mast - 0.65, tip, 1.3, rise * 0.25)
      city.fillStyle = "#ff71a9"
      city.fillRect(mast - 1, tip - 1, 2, 2)
      city.fillStyle = accent
      city.fillRect(x + size * 0.12, -rise, 1.4, rise * 0.38)
      for (let n = 0; n < 3; n++) city.fillRect(x + size * 0.4, -rise + 4 + n * 3, size * 0.56, 1)
    }
    city.globalAlpha = near ? 0.78 : 0.4
    for (let y = -rise + 6; y < -2; y += 4) {
      if (random() > 0.6) continue
      city.fillStyle = random() > 0.5 ? accent : "#ab8ceb"
      for (let col = 2; col < size - 2; col += 4) {
        if (random() < 0.32) city.fillRect(x + col, y, 1.8, 1.1)
      }
    }
    city.globalAlpha = 1
  }
  for (const near of [false, true]) {
    for (let x = -pad; x < w + pad; ) {
      const size = (near ? 6 : 3) + random() * (near ? 17 : 9)
      const edge = Math.min(1, Math.abs(x - center) / (span * 0.153))
      const rise = height * (0.014 + (0.055 + 0.29 * edge) * random() ** 1.6) * (near ? 0.62 : 1)
      tower(x, size, rise, near, rise > height * 0.23 && random() < 0.25)
      x += size * 0.93
    }
    if (!near) {
      for (const [dx, breadth, altitude, spire = false] of [
        [-0.211, 0.068, 0.36],
        [-0.187, 0.076, 0.46, true],
        [-0.122, 0.071, 0.39],
        [-0.082, 0.062, 0.26],
        [0.181, 0.065, 0.31],
        [0.242, 0.068, 0.38],
      ] as const) {
        tower(center + span * dx, height * breadth, height * altitude, true, spire)
      }
    }
  }

  drawSanPedro(city, center, span, height)

  return (ctx: CanvasRenderingContext2D, horizon: number, pan: number) => {
    const y = horizon - height
    ctx.drawImage(ridges.canvas, -pad + pan * 0.35, y, width, height + 2)
    ctx.drawImage(city.canvas, -pad + pan, y, width, height + 2)
  }
}
