import assert from "node:assert/strict"
import { test } from "node:test"
import { camera, GRID_HEIGHT, roadHeight, skyHeight } from "../components/outrun/camera.ts"
import { resolveBootstrapTheme } from "./theme-default-policy.ts"

function preferences(theme?: string, version = "2") {
  const data = new Map([["theme-policy", version]])
  if (theme) data.set("theme", theme)
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value)
    },
    removeItem: (key: string) => {
      data.delete(key)
    },
  }
}

test("a constrained first visit does not persist a downgrade", () => {
  for (const nav of [
    { deviceMemory: 2 },
    { deviceMemory: 4, hardwareConcurrency: 2 },
    { connection: { saveData: true } },
    { connection: { effectiveType: "slow-2g" } },
    { connection: { effectiveType: "2g" } },
  ]) {
    const storage = preferences()
    assert.equal(resolveBootstrapTheme(storage, nav), null)
    assert.equal(storage.getItem("theme"), null)
    assert.equal(resolveBootstrapTheme(storage, {}), "outrun")
  }
})

test("only a legacy auto-written system choice is discarded", () => {
  assert.equal(resolveBootstrapTheme(preferences("system", "1"), {}), "outrun")
  for (const saved of ["light", "dark", "system", "outrun"]) {
    const storage = preferences(saved)
    assert.equal(resolveBootstrapTheme(storage, {}), null)
    assert.equal(storage.getItem("theme"), saved)
  }
})

test("the disc clears the identity column or the stacked mobile heading", () => {
  const desktop = camera(1440, 900, false, 0, 0, 0, 0)
  assert.ok(desktop.sunX - desktop.radius > desktop.w * 0.55)
  const phone = camera(390, 844, true, 0, 0, 0, 0)
  assert.ok(phone.sunY - phone.radius > phone.h * 0.35)
  assert.ok(phone.sunY + phone.radius < phone.horizon)
})

test("the horizon stays on the shader strip from sunset to night", () => {
  for (const stacked of [true, false]) {
    const w = stacked ? 390 : 1440
    const h = stacked ? 844 : 900
    const hero = camera(w, h, stacked, 0, 0, 0, 0)
    const end = camera(w, h, stacked, 1, 0, 0, 0)
    assert.equal(hero.night, 0)
    assert.equal(end.night, 1)
    assert.ok(end.sunY < hero.sunY)
    for (let n = 0; n <= 20; n++) {
      const view = camera(w, h, stacked, n / 20, 1, 6, -6)
      assert.ok(h - view.horizon < h * GRID_HEIGHT)
      assert.ok(view.sunX + view.radius < w)
    }
  }
})

test("compact page skies meet the masthead while the road reaches the bottom", () => {
  for (const [w, h, mast] of [[320, 568, 212], [844, 390, 280], [1440, 900, 280], [1920, 1080, 280]] as const) {
    const sky = skyHeight(h, mast)
    const still = camera(w, h, false, 0, 0, 0, 0, sky)
    assert.ok(Math.abs(still.horizon - mast) < 0.01)
    assert.ok(still.sunX - still.radius > w * 0.55)
    assert.ok(still.sunY - still.radius > 68)
    for (const progress of [0, 0.5, 1]) {
      const view = camera(w, h, false, progress, 1, 6, -6, sky)
      assert.ok(h - view.horizon <= roadHeight(h, sky))
      assert.ok(view.sunX + view.radius < w)
    }
  }
})

test("home keeps its original strip; very short banners retain a positive floor", () => {
  assert.equal(roadHeight(900, skyHeight(900)), Math.ceil(900 * GRID_HEIGHT))
  const short = camera(650, 210, false, 0, 1, 0, 6, skyHeight(210, 280))
  assert.ok(short.horizon < short.h)
})
