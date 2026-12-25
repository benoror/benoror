// Poster composition, not a single literal viewpoint. X is in thousandths of
// the valley span from the sun; Y is a percentage of the band above the road.
type Profile = readonly (readonly [number, number])[]

// The long limestone wall of the Sierra Madre Oriental, with the two deep
// clefts of Chipinque's La M. Keep the far ridge low behind the saddle.
export const sierraMadre: Profile = [
  [-1000, 49], [-684, 68], [-610, 63], [-550, 80], [-440, 67], [-346, 74],
  [-318, 69], [-297, 71], [-272, 69], [-248, 73], [-230, 74], [-223, 82],
  [-213, 84], [-204, 83], [-198, 80], [-194, 69], [-190, 79], [-187, 81],
  [-177, 80], [-171, 73], [-168, 71], [-165, 79], [-156, 80], [-145, 76],
  [-123, 72], [-108, 64], [-95, 56], [-83, 53], [-66, 38], [-49, 33],
  [-32, 18], [-15, 13], [0, 6], [21, 13], [70, 34], [152, 45], [240, 39],
  [330, 60], [450, 51], [1000, 47],
]

export const antenna = [91, 63] as const

// Cerro de la Silla: rounded Antena shoulder, rising blade of Pico Norte,
// abrupt saddle, shorter Pico Sur, then the stepped La Virgen shoulder.
export const silla: Profile = [
  [-1000, 18], [-620, 42], [-564, 29], [-475, 49], [-402, 31], [-341, 55],
  [-275, 47], [-233, 57], [-204, 44], [-188, 45], [-160, 36], [-138, 39],
  [-103, 24], [-85, 27], [-60, 16], [-44, 15], [0, 3], [22, 16], [35, 21],
  [54, 40], [64, 48], [76, 54], antenna, [94, 63], [119, 51], [125, 50],
  [141, 60], [160, 74], [163, 75], [165, 63], [168, 60], [173, 58],
  [176, 59], [179, 68], [182, 70], [186, 69], [190, 65], [193, 59],
  [201, 56], [209, 60], [214, 59], [223, 54], [238, 50], [244, 47],
  [258, 42], [275, 29], [288, 25], [308, 13], [360, 24], [1000, 40],
]

type Brush = CanvasRenderingContext2D

// All paths below are drawn once per resize, at a design height of 250.
function koi(ctx: Brush) {
  // Two setbacks, narrow glass crown and horizontal floor plates.
  ctx.fillStyle = "#101039"
  ctx.fill(new Path2D("M-27 0V-63L-20 -68V-117H-16V-171L2 -175L16 -170V-116L21 -113V-62L27 -57V0Z"))
  ctx.fillStyle = "#472057"
  ctx.fill(new Path2D("M2 0V-175L16 -170V-116L21 -113V-62L27 -57V0Z"))
  ctx.fillStyle = "#63eaff"
  for (let x = -15; x <= 14; x += 3) ctx.fillRect(x, -173 + Math.abs(x) * 0.24, 1, 10)
  for (let y = -160; y < -18; y += 4) {
    const half = y < -116 ? 16 : y < -64 ? 20 : 26
    ctx.fillStyle = y % 12 ? "#509fff6b" : "#7ae6ffcd"
    ctx.fillRect(-half, y, half + 1, 1)
    ctx.fillStyle = y % 16 ? "#ff89b477" : "#ffe3bc"
    ctx.fillRect(3, y, half - 4, 1)
  }
  ctx.fillStyle = "#b4feff"
  ctx.fillRect(1, -174, 1.5, 136)
  ctx.fillStyle = "#ff99c2"
  ctx.fillRect(15, -170, 1.4, 54)
}

function avalanz(ctx: Brush) {
  // Lit cross-braces between the three dark blocks of Torre Avalanz.
  ctx.fillStyle = "#0d0d34"
  ctx.fillRect(-17, -111, 34, 111)
  for (const x of [-18, 13]) {
    ctx.fillStyle = x < 0 ? "#ed80ac" : "#994783"
    ctx.fillRect(x, -111, 5, 109)
    ctx.fillStyle = "#50346a"
    ctx.fillRect(x, -72, 5, 72)
  }
  for (let y = -111; y < -20; y += 35) {
    ctx.fillStyle = "#704fff"
    ctx.fillRect(-13, y, 26, 6)
    ctx.strokeStyle = "#b2fcff"
    ctx.lineWidth = 1.2
    ctx.stroke(new Path2D(`M-13 ${y}h26l-13 6 -13 -6m0 6 13 -6 13 6`))
    ctx.fillStyle = "#ffc4a6"
    ctx.fillRect(-9, y + 11, 6, 1.6)
    ctx.fillRect(3, y + 20, 8, 1.6)
  }
}

function puente(ctx: Brush) {
  // Puente de la Unidad: one leaning pylon and a single fan of stays.
  ctx.fillStyle = "#120f39"
  ctx.fillRect(-161, -15, 223, 5)
  ctx.fillStyle = "#ff9bc2"
  ctx.fillRect(-161, -16, 223, 1.6)
  ctx.strokeStyle = "#ffd3cfb0"
  ctx.lineWidth = 1.1
  ctx.beginPath()
  for (let i = 0; i < 10; i++) {
    ctx.moveTo(36 - i * 2.1, -83 + i * 4.1)
    ctx.lineTo(-145 + i * 14, -16)
  }
  ctx.stroke()
  ctx.fillStyle = "#321747"
  ctx.fill(new Path2D("M-7 -16L34 -91L41 -88L16 -40L15 -16Z"))
  ctx.fillStyle = "#ffbfae"
  ctx.fill(new Path2D("M-7 -16L34 -91L38 -89L0 -16Z"))
  ctx.fillRect(34, -93, 2.5, 2.5)
}

export function drawSanPedro(ctx: Brush, center: number, span: number, height: number) {
  const scale = height / 250
  for (const [offset, draw] of [[-0.145, koi], [0.216, avalanz], [0.139, puente]] as const) {
    ctx.save()
    ctx.translate(center + span * offset, 0)
    ctx.scale(scale, scale)
    draw(ctx)
    ctx.restore()
  }
}
