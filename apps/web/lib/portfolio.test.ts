import assert from "node:assert/strict"
import { test } from "node:test"
import { portfolioItems } from "@workspace/data/web/portfolio"
import {
  getPortfolioIndexPath,
  getPortfolioItem,
  getPortfolioItemPath,
  getPortfolioItemSlug,
  getPortfolioSlugs,
  getSlidesEmbedUrl,
  getYouTubeEmbedUrl,
  isDirectVideoUrl,
} from "./portfolio.ts"

test("every portfolio item has a unique, stable, URL-safe slug from its id", () => {
  const slugs = getPortfolioSlugs()
  assert.equal(slugs.length, portfolioItems.length)
  assert.equal(new Set(slugs).size, portfolioItems.length)
  assert.ok(slugs.includes("quality-vs-cadence"))
  assert.ok(slugs.includes("wabridge"))
  assert.ok(slugs.includes("mba-thesis"))
  assert.ok(slugs.includes("controller-tower"))
  assert.equal(getPortfolioItemSlug(portfolioItems[0]!), portfolioItems[0]!.id)
})

test("lookup and paths", () => {
  const item = getPortfolioItem("smart-contracts")
  assert.equal(item?.title, "A Brief Intro to Smart Contracts in Blockchains")
  assert.equal(getPortfolioItemPath("smart-contracts"), "/portfolio/smart-contracts")
  assert.equal(getPortfolioIndexPath("talks"), "/portfolio?tab=media")
  assert.equal(getPortfolioIndexPath("publications"), "/portfolio?tab=media")
  assert.equal(getPortfolioIndexPath("projects"), "/portfolio")
  assert.equal(getPortfolioItem("no-such-item"), undefined)
})

test("controller-tower is a flat projects item with CAD-only detail fields", () => {
  const item = getPortfolioItem("controller-tower")
  assert.equal(item?.title, "Active 8 Controller Tower")
  assert.equal(item?.section, "projects")
  assert.equal(item?.category, "3D Print")
  assert.equal(item?.status, "v0.0.2-alpha · CAD only")
  assert.equal(item?.images.length, 1)
  assert.equal(item?.images[0], "/images/portfolio/controller-tower/cover_16x9.jpg")
  assert.equal(item?.gallery?.length, 9)
  assert.equal(
    item?.gallery?.[0]?.src,
    "/images/portfolio/controller-tower/closeup_top_20deg_v1_a_share.jpg",
  )
  assert.notEqual(item?.images[0], item?.gallery?.[0]?.src)
  assert.equal(item?.versions?.length, 2)
  assert.equal(item?.versions?.[0]?.version, "v0.0.1-alpha")
  assert.equal(item?.versions?.[1]?.version, "v0.0.2-alpha")
  assert.equal(
    item?.versions?.[0]?.url,
    "https://drive.google.com/drive/folders/1j_bl82lFObcsNvx0rG3SEpn2ho3WgeLe",
  )
  assert.equal(
    item?.versions?.[1]?.url,
    "https://drive.google.com/drive/folders/1Ci6CJGZb8S0VZ7DiyRF4cTYNPSIvrSW6",
  )
  assert.ok((item?.versions?.[0]?.highlights?.length ?? 0) > 0)
  assert.ok((item?.versions?.[1]?.highlights?.length ?? 0) > 0)
  assert.match(item?.versions?.[1]?.notes ?? "", /CAD-only/)
  assert.ok((item?.specs?.length ?? 0) > 0)
  assert.equal(item?.models3d?.length, 1)
  assert.equal(
    item?.models3d?.[0]?.src,
    "/models/controller-tower/controller_tower_v0.0.2-alpha.glb",
  )
  assert.equal(item?.models3d?.[0]?.version, "v0.0.2-alpha")
  assert.equal(getPortfolioItemPath("controller-tower"), "/portfolio/controller-tower")
  assert.match(item?.description ?? "", /CAD-only/)
  assert.ok(!(item?.links?.video))
})

test("pursuit-of-polymathy lives under the publications section (Media tab)", () => {
  const item = getPortfolioItem("pursuit-of-polymathy")
  assert.equal(item?.title, "Pursuit of Polymathy")
  assert.equal(item?.section, "publications")
  assert.equal(item?.category, "Podcast")
  assert.equal(getPortfolioIndexPath(item?.section), "/portfolio?tab=media")
})

test("portfolio folds into Projects and Media with expected counts and venues", () => {
  const projects = portfolioItems.filter((item) => item.section === "projects")
  const media = portfolioItems.filter(
    (item) => item.section === "talks" || item.section === "publications",
  )
  assert.equal(projects.length, 19)
  assert.equal(media.length, 16)
  assert.ok(projects.some((item) => item.id === "controller-tower"))
  assert.ok(!projects.some((item) => item.id === "pursuit-of-polymathy"))
  assert.ok(media.some((item) => item.id === "pursuit-of-polymathy"))
  assert.equal(getPortfolioItem("rotary-crypto")?.venue, "Rotary Club")
  assert.equal(getPortfolioItem("fiets")?.venue, "FIETS Expo")
  assert.equal(getPortfolioItem("alerts-scaling")?.venue, "Apptegy")
})

test("YouTube embed URLs use youtube-nocookie and handle watch, short, and playlist links", () => {
  assert.equal(
    getYouTubeEmbedUrl("https://www.youtube.com/watch?v=eAJ8aoIgKig"),
    "https://www.youtube-nocookie.com/embed/eAJ8aoIgKig",
  )
  assert.equal(
    getYouTubeEmbedUrl("https://youtu.be/l92O7tqq0iw"),
    "https://www.youtube-nocookie.com/embed/l92O7tqq0iw",
  )
  assert.equal(
    getYouTubeEmbedUrl("https://www.youtube.com/playlist?list=PLI5et9ejV-eQ"),
    "https://www.youtube-nocookie.com/embed/videoseries?list=PLI5et9ejV-eQ",
  )
  assert.equal(
    getYouTubeEmbedUrl("https://github.com/benoror/wabridge/raw/main/demo.mp4"),
    undefined,
  )
  assert.equal(getYouTubeEmbedUrl("not a url"), undefined)
})

test("slides.com URLs become embed URLs; Google Slides are left alone", () => {
  assert.equal(
    getSlidesEmbedUrl("https://slides.com/benoror/quality-vs-cadence"),
    "https://slides.com/benoror/quality-vs-cadence/embed",
  )
  assert.equal(
    getSlidesEmbedUrl("https://slides.com/benoror/quality-vs-cadence/embed"),
    "https://slides.com/benoror/quality-vs-cadence/embed",
  )
  assert.equal(
    getSlidesEmbedUrl(
      "https://docs.google.com/presentation/d/1NoKRGYIL5W_yuAcLBjnwaE9pY3SSEKCAftRqam0puPM/edit",
    ),
    undefined,
  )
})

test("direct video files are detected for a native player", () => {
  assert.equal(
    isDirectVideoUrl(
      "https://github.com/benoror/wabridge/raw/main/docs/media/demo.mp4",
    ),
    true,
  )
  assert.equal(isDirectVideoUrl("https://www.youtube.com/watch?v=abc"), false)
})
