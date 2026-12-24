import { valleyX } from "./camera"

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
  const height = Math.ceil(Math.min(h * 0.28, w * 0.32))
  const width = w + 2 * pad
  const valley = valleyX(stacked)
  const span = Math.min(w * (stacked ? 1.6 : 1), h * 2.1)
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

  // A saddle-backed ridge behind the city. Subdivide the skyline, then break
  // the shaded faces along the same vertices so the rim stays razor sharp.
  const peaks: Point[] = [
    [-1, 0.3],
    [-0.71, 0.55],
    [-0.63, 0.4],
    [-0.51, 0.69],
    [-0.42, 0.28],
    [-0.34, 0.49],
    [-0.31, 0.37],
    [-0.237, 0.62],
    [-0.208, 0.59],
    [-0.178, 0.84],
    [-0.139, 0.51],
    [-0.12, 0.61],
    [-0.093, 0.36],
    [-0.078, 0.4],
    [-0.045, 0.17],
    [0, 0.055],
    [0.03, 0.15],
    [0.045, 0.12],
    [0.093, 0.31],
    [0.12, 0.27],
    [0.165, 0.57],
    [0.18, 0.51],
    [0.225, 0.8],
    [0.25, 0.53],
    [0.286, 0.66],
    [0.35, 0.3],
    [0.54, 0.68],
    [1, 0.35],
  ]
  const ridge = (offset: number, scale: number, top: string, base: string, rim: string) => {
    const crest: Point[] = []
    for (let i = 1; i < peaks.length; i++) {
      const [x, y] = peaks[i - 1]!
      const [endX, endY] = peaks[i]!
      const steps = Math.ceil(((endX - x) * span) / 6)
      for (let n = 0; n < steps; n++) {
        const a = n / steps
        const px = w * valley + span * (x + (endX - x) * a + offset)
        const py = y + (endY - y) * a + (random() - 0.5) * 0.045
        crest.push([px, -height * py * scale])
      }
    }
    const shade = ridges.createLinearGradient(0, -height * scale, 0, 0)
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
    for (let i = 0; i < crest.length - 3; i += 3) {
      const [x, y] = crest[i]!
      const [x2, y2] = crest[i + 3]!
      const foot = x + (random() - 0.5) * y * 1.3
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
  ridge(-0.048, 0.91, "#612879", "#fd6793", "#ffb0c8a6")
  ridge(0, 1, "#1c124f", "#ad3880", "#ff69a5e0")

  // Lit side, antenna, roof, then individual strips of occupied windows.
  const tower = (x: number, size: number, rise: number, near: boolean, spire: boolean) => {
    const left = x < valley * w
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
      const edge = Math.min(1, Math.abs(x - w * valley) / (span * 0.18))
      const rise = height * (0.018 + (0.09 + 0.43 * edge) * random() ** 1.6) * (near ? 0.62 : 1)
      tower(x, size, rise, near, rise > height * 0.27 && random() < 0.4)
      x += size * 0.93
    }
    if (!near) {
      for (const [dx, breadth, altitude] of [
        [-0.225, 0.105, 0.51],
        [-0.19, 0.07, 0.32],
        [0.157, 0.08, 0.52],
        [0.18, 0.125, 0.76],
        [0.21, 0.067, 0.46],
      ] as const) {
        tower(w * valley + span * dx, height * breadth, height * altitude, true, true)
      }
    }
  }

  return (ctx: CanvasRenderingContext2D, horizon: number, pan: number) => {
    const y = horizon - height
    ctx.drawImage(ridges.canvas, -pad + pan * 0.35, y, width, height + 2)
    ctx.drawImage(city.canvas, -pad + pan, y, width, height + 2)
  }
}
