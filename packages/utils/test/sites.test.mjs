import assert from "node:assert/strict"
import { test } from "node:test"
import { PRODUCTION, resolveSites, siteHref } from "../src/sites.js"

const branch = "-git-feat-outrun-night-drive-ben-orozcos-projects.vercel.app"
const preview = {
  NODE_ENV: "production",
  VERCEL: "1",
  VERCEL_ENV: "preview",
  VERCEL_BRANCH_URL: `benoror${branch}`,
  VERCEL_URL: "benoror-1234-team.vercel.app",
}
const web = resolveSites("web", preview)

test("production keeps the exact public domains and ignores all preview overrides", () => {
  const sites = resolveSites("web", {
    ...preview,
    VERCEL_ENV: "production",
    NEXT_PUBLIC_NOTES_URL: "example.org",
  })
  assert.equal(sites.production, true)
  assert.equal(sites.web, "https://www.benoror.com")
  assert.equal(sites.notes, "https://notes.benoror.com")
  for (const url of Object.values(PRODUCTION)) {
    assert.equal(siteHref(sites, url), url)
    assert.equal(siteHref(sites, `${url}/a?x=y#z`), `${url}/a?x=y#z`)
  }
  assert.equal(resolveSites("resume", { DEPLOYMENT_ENV: "production" }).resume, "https://resume.benoror.com")
})

test("Vercel Preview takes priority over optimization and legacy production flags", () => {
  const sites = resolveSites("web", { ...preview, DEPLOYMENT_ENV: "production" })
  assert.equal(sites.production, false)
  assert.equal(siteHref(sites, PRODUCTION.web), "/")
  assert.equal(siteHref(sites, `${PRODUCTION.apex}/#about`), "/#about")
  assert.equal(siteHref(sites, PRODUCTION.portfolio), "/portfolio")
  assert.equal(
    siteHref(sites, `${PRODUCTION.portfolio}/controller-tower?tab=media#v2`),
    "/portfolio/controller-tower?tab=media#v2",
  )
  assert.equal(siteHref(sites, `${PRODUCTION.podcast}/podcast/an-episode`), "/podcast/an-episode")
  assert.equal(siteHref(sites, `${PRODUCTION.podcast}#episode-4`), "/podcast#episode-4")
  assert.equal(siteHref(sites, `${PRODUCTION.feed}?source=notes&page=2`), "/feed?source=notes&page=2")
  for (const path of ["/feed.rss", "/feed.xml"]) {
    assert.equal(siteHref(sites, PRODUCTION.feed + path), path)
    assert.equal(
      siteHref(sites, PRODUCTION.feed + path, { absolute: true }),
      `https://benoror${branch}${path}`,
    )
  }
})

test("all three projects can find the other two on the same Git branch", () => {
  for (const [app, name] of Object.entries({
    web: "benoror",
    resume: "benoror-resume",
    notes: "benoror-notes",
  })) {
    const sites = resolveSites(app, { ...preview, VERCEL_BRANCH_URL: `${name}${branch}` })
    assert.equal(sites.web, `https://benoror${branch}`)
    assert.equal(sites.resume, `https://benoror-resume${branch}`)
    assert.equal(sites.notes, `https://benoror-notes${branch}`)
    assert.equal(siteHref(sites, PRODUCTION[app]), "/")
  }
  assert.equal(siteHref(web, `${PRODUCTION.cv}#ai-tools`), `https://benoror-resume${branch}#ai-tools`)
  assert.equal(
    siteHref(web, `${PRODUCTION.resume}/pdf/Ben%20Orozco%20-%20Resume.pdf`),
    `https://benoror-resume${branch}/pdf/Ben%20Orozco%20-%20Resume.pdf`,
  )
  assert.equal(
    siteHref(web, "http://notes.benoror.com/Work/a?b=c#top"),
    `https://benoror-notes${branch}/Work/a?b=c#top`,
  )
})

test("framework-prefixed Vercel values also work without private build variables", () => {
  const sites = resolveSites("notes", {
    NEXT_PUBLIC_VERCEL_ENV: "preview",
    NEXT_PUBLIC_VERCEL_BRANCH_URL: `https://benoror-notes${branch}/`,
  })
  assert.equal(siteHref(sites, PRODUCTION.apex), `https://benoror${branch}`)
  assert.equal(siteHref(sites, PRODUCTION.feed), `https://benoror${branch}/feed`)
  assert.equal(siteHref(sites, PRODUCTION.notes + "/Work/a"), "/Work/a")
})

test("local dev and local optimized builds use the three documented ports", () => {
  for (const env of [{}, { NODE_ENV: "production" }, { VERCEL_ENV: "development", VERCEL: "1" }]) {
    const sites = resolveSites("web", env)
    assert.equal(siteHref(sites, PRODUCTION.resume + "/cover-letter"), "http://localhost:3001/cover-letter")
    assert.equal(siteHref(sites, PRODUCTION.notes + "/index.xml"), "http://localhost:3002/index.xml")
    assert.equal(siteHref(sites, PRODUCTION.feed), "/feed")
    assert.equal(siteHref(resolveSites("resume", env), PRODUCTION.web), "http://localhost:3000")
    assert.equal(
      siteHref(resolveSites("notes", env), PRODUCTION.portfolio),
      "http://localhost:3000/portfolio",
    )
  }
  assert.equal(
    resolveSites("web", { NEXT_PUBLIC_RESUME_URL: "http://127.0.0.1:4301/" }).resume,
    "http://127.0.0.1:4301",
  )
})

test("explicit public origins beat Related Projects, which beat inferred aliases", () => {
  const related = JSON.stringify([
    { project: { name: "benoror-notes" }, preview: { branch: "notes-peer.example" } },
    {
      project: { name: "benoror-resume" },
      preview: { branch: "cv-peer.example", customEnvironment: "resume-peer.example" },
    },
  ])
  const sites = resolveSites("web", {
    ...preview,
    VERCEL_RELATED_PROJECTS: related,
    NEXT_PUBLIC_NOTES_URL: "https://notes-staging.example/",
  })
  assert.equal(sites.resume, "https://resume-peer.example")
  assert.equal(sites.notes, "https://notes-staging.example")
  assert.equal(
    resolveSites("web", { ...preview, VERCEL_RELATED_PROJECTS: related }).notes,
    "https://notes-peer.example",
  )
  assert.deepEqual(resolveSites("web", { ...preview, VERCEL_RELATED_PROJECTS: "[" }), web)
})

test("never substitute a commit hash, production, an unrelated app, or a fake same-origin mount for a missing peer", () => {
  const env = {
    ...preview,
    VERCEL_BRANCH_URL: "",
    VERCEL_RELATED_PROJECTS:
      '[{"project":{"name":"benoror-notes"},"production":{"alias":"notes.benoror.com"}}]',
  }
  const sites = resolveSites("web", env)
  assert.equal(sites.web, "https://benoror-1234-team.vercel.app")
  assert.equal(siteHref(sites, PRODUCTION.podcast), "/podcast")
  assert.equal(siteHref(sites, PRODUCTION.resume), undefined)
  assert.equal(siteHref(sites, PRODUCTION.notes), undefined)
  for (const invalid of [
    "http://localhost:3002",
    PRODUCTION.notes,
    "https://example.org/path",
    "ftp://example.org",
    "https://example.org/?x=1",
  ]) {
    assert.equal(resolveSites("web", { ...env, NEXT_PUBLIC_NOTES_URL: invalid }).notes, null)
  }
  for (const alias of [
    "other-git-demo-team.vercel.app",
    "benoror-git-demo.example.org",
    `benoror${branch.replace("drive", "drives")}`,
  ]) {
    assert.equal(resolveSites("web", { ...preview, VERCEL_BRANCH_URL: alias }).resume, null)
  }
})

test("third-party URLs, mail, fragments and paths are untouched; external aliases have real upstream destinations", () => {
  for (const href of [
    "#top",
    "/portfolio?q=1#tab",
    "mailto:hello@benoror.com",
    "https://example.org/notes.benoror.com",
    "https://notes.benoror.com.example.org",
    "https://github.com/benoror",
  ]) {
    assert.equal(siteHref(web, href), href)
  }
  assert.equal(siteHref(web, PRODUCTION.blog), "https://benoror.bearblog.dev")
  assert.equal(siteHref(web, PRODUCTION.dotfiles), "https://github.com/benoror/dotfiles")
  assert.equal(siteHref(web, PRODUCTION.web + "//portfolio"), "/portfolio")
})
