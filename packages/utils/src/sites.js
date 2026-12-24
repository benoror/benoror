// Plain ESM so both Next config files and a standalone Quartz build can load
// this before tsc runs. These public URLs also anchor metadata and feed identity.
export const PRODUCTION = {
  web: "https://www.benoror.com",
  apex: "https://benoror.com",
  portfolio: "https://portfolio.benoror.com",
  podcast: "https://podcast.benoror.com",
  feed: "https://feed.benoror.com",
  resume: "https://resume.benoror.com",
  cv: "https://cv.benoror.com",
  notes: "https://notes.benoror.com",
  blog: "https://blog.benoror.com",
  dotfiles: "https://dotfiles.benoror.com",
}

export const BEAR_BLOG = "https://benoror.bearblog.dev"
export const SECTION_PATHS = new Map([
  [new URL(PRODUCTION.portfolio).hostname, "/portfolio"],
  [new URL(PRODUCTION.podcast).hostname, "/podcast"],
  [new URL(PRODUCTION.feed).hostname, "/feed"],
])

const projects = { web: "benoror", resume: "benoror-resume", notes: "benoror-notes" }
const local = {
  web: "http://localhost:3000",
  resume: "http://localhost:3001",
  notes: "http://localhost:3002",
}
const publicHosts = new Set(Object.values(PRODUCTION).map((url) => new URL(url).hostname))

/** @typedef {keyof typeof projects} App */

/** @param {unknown} value @param {boolean} preview */
function origin(value, preview) {
  if (typeof value !== "string" || !value.trim()) return
  try {
    const url = new URL(value.includes("://") ? value : `https://${value}`)
    if (url.username || url.password || url.search || url.hash || url.pathname !== "/") return
    if (url.protocol !== "https:" && (preview || url.protocol !== "http:")) return
    if (publicHosts.has(url.hostname) || (preview && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(url.hostname)))
      return
    return url.origin
  } catch {
    return undefined
  }
}

/** @param {string | undefined} json */
function relatedProjects(json) {
  try {
    const rows = JSON.parse(json || "[]")
    return Array.isArray(rows) ? rows : []
  } catch {
    return []
  }
}

/**
 * Only the project name changes between standard Git *branch* aliases.
 * Unique deployment IDs are unrelated. Never guess a truncated DNS label.
 * @param {string | undefined} branch @param {App} app @param {App} target
 */
function sibling(branch, app, target) {
  if (!branch) return
  const host = new URL(branch).hostname
  if (!host.startsWith(`${projects[app]}-git-`) || !/^[a-z0-9-]+\.vercel\.app$/.test(host)) return
  const alias = projects[target] + host.slice(projects[app].length)
  if (host.indexOf(".") <= 63 && alias.indexOf(".") <= 63) return `https://${alias}`
}

/**
 * Resolve once during each app's build. Send only this small public result to
 * Next clients, never process.env or the full related-projects payload.
 * @param {App} app @param {Record<string, string | undefined>} env
 */
export function resolveSites(app, env) {
  // NODE_ENV describes optimization, not the deployment. Preview builds also
  // set NODE_ENV=production and VERCEL=1.
  const stage =
    env.VERCEL_ENV ||
    env.NEXT_PUBLIC_VERCEL_ENV ||
    env.VERCEL_TARGET_ENV ||
    env.NEXT_PUBLIC_VERCEL_TARGET_ENV ||
    env.DEPLOYMENT_ENV
  const production = stage === "production"
  const branch = origin(env.VERCEL_BRANCH_URL || env.NEXT_PUBLIC_VERCEL_BRANCH_URL, true)
  const deployment = origin(env.VERCEL_URL || env.NEXT_PUBLIC_VERCEL_URL, true)
  const preview = stage
    ? !["production", "development", "local", "test"].includes(stage)
    : Boolean(branch || deployment || env.VERCEL === "1")
  const related = relatedProjects(env.VERCEL_RELATED_PROJECTS)

  /** @param {App} target */
  function resolve(target) {
    if (production) return PRODUCTION[target]
    const override = origin(env[`NEXT_PUBLIC_${target.toUpperCase()}_URL`], preview)
    if (override) return override
    if (!preview) return local[target]
    if (target === app) return branch ?? deployment ?? null
    const peer = related.find((row) => row?.project?.name === projects[target])?.preview
    return (
      origin(peer?.customEnvironment, true) ??
      origin(peer?.branch, true) ??
      sibling(branch, app, target) ??
      null
    )
  }

  return { app, production, web: resolve("web"), resume: resolve("resume"), notes: resolve("notes") }
}

/**
 * Convert a public destination at the navigation boundary, not in SEO data.
 * Same-app paths follow the actual preview/localhost origin. An unknown peer
 * has no link: there are no /notes or /resume mounts inside the web app.
 * @param {ReturnType<typeof resolveSites>} sites
 * @param {string} href
 * @param {{ absolute?: boolean }} [options] Use an origin for RSS and downloads.
 */
export function siteHref(sites, href, { absolute = false } = {}) {
  if (sites.production || !/^(?:https?:)?\/\//i.test(href)) return href
  let url
  try {
    url = new URL(href, PRODUCTION.web)
  } catch {
    return href
  }
  if (!publicHosts.has(url.hostname) || url.username || url.password || url.port) return href

  const host = `https://${url.hostname}`
  const suffix = url.search + url.hash
  let path = url.pathname.replace(/^\/+/, "/")
  if (path === "/") path = ""
  // These two aliases point outside the monorepo, not to Next routes.
  if (host === PRODUCTION.blog) return BEAR_BLOG + path + suffix
  if (host === PRODUCTION.dotfiles) return `https://github.com/benoror/dotfiles${path}${suffix}`

  const section = SECTION_PATHS.get(url.hostname)
  if (section && path !== section && !path.startsWith(`${section}/`)) {
    if (section !== "/feed" || (path !== "/feed.rss" && path !== "/feed.xml")) path = section + path
  }
  const target =
    host === PRODUCTION.notes
      ? "notes"
      : host === PRODUCTION.resume || host === PRODUCTION.cv
        ? "resume"
        : "web"
  const base = sites[target]
  if (target === sites.app && (!absolute || !base)) return (path || "/") + suffix
  return base ? base + path + suffix : undefined
}
