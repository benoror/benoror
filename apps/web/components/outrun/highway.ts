import { Camera, Mesh, PlaneGeometry, ShaderMaterial, WebGLRenderer } from "three"
import { GRID_DEPTH, roadHeight, type Camera as View } from "./camera"

// All fine horizontal detail varies in Y. The X axis carries only broad light
// gradients, so interpolate it in the compositor instead of shading a full screen.
const COLUMNS = 128

export function createHighway(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  })
  if (!context) return

  const renderer = new WebGLRenderer({ canvas, context })
  const camera = new Camera()
  const geometry = new PlaneGeometry(2, 2)
  const uniforms = {
    travel: { value: 0 },
    night: { value: 0 },
    center: { value: 0 },
    height: { value: 0 },
    floorHeight: { value: 0 },
    depth: { value: GRID_DEPTH },
  }
  const material = new ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader: `
      varying vec2 uvScreen;
      void main() {
        uvScreen = uv;
        gl_Position = vec4(position.xy, 0., 1.);
      }`,
    fragmentShader: `
      varying vec2 uvScreen;
      uniform float travel, night, center, height, floorHeight, depth;
      void main() {
        // Inverse perspective: equally spaced road markings in world Z.
        float y = 1. - uvScreen.y * height / floorHeight;
        float horizonFade = smoothstep(0.055, 0.30, y);
        float z = depth / max(y, 0.03) + travel;
        float px = abs(fract(z + 0.5) - 0.5) * y * y * floorHeight / depth;
        float line = 1. - smoothstep(0.08, 1.0, px);
        float bloom = 0.22 / (1. + px * px * 0.46);
        float x = abs(uvScreen.x - center);
        float shimmer = 0.90 + 0.10 * sin((z - travel) * 3.75 + travel * 6.2831853);
        float reflection = (1. - smoothstep(0., 0.14 + y * 0.05, x)) * shimmer;
        vec3 fog = mix(vec3(0.94, 0.765, 0.85), vec3(0.29, 0.46, 0.98), night);
        vec3 neon = mix(vec3(0.22, 0.69, 1.), vec3(0.38, 0.39, 1.), night);
        vec3 light = mix(neon, vec3(1., 0.24, 0.61), reflection * (1. - night * 0.6));
        vec3 color = mix(fog, light, smoothstep(0.07, 0.36, y));
        float alpha = horizonFade * (line * 0.74 + bloom) * (1. - 0.56 * y);
        gl_FragColor = vec4(color * alpha, alpha);
      }`,
  })
  const road = new Mesh(geometry, material)
  road.frustumCulled = false

  return {
    resize(h: number, dpr: number, sky: number) {
      uniforms.height.value = roadHeight(h, sky)
      renderer.setPixelRatio(dpr)
      renderer.setSize(COLUMNS, uniforms.height.value, false)
      canvas.style.height = `${uniforms.height.value}px`
    },
    draw(view: View, travel: number) {
      uniforms.floorHeight.value = view.h - view.horizon
      uniforms.center.value = view.vanishingX / view.w
      uniforms.night.value = view.night
      uniforms.travel.value = travel
      renderer.render(road, camera)
    },
    dispose() {
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
