import assert from "node:assert/strict"
import { test } from "node:test"
import { BASE_RESUME_DOCUMENT } from "@workspace/data/resume"
import { resolveSites } from "@workspace/utils/sites"

// Match Next's build-time injection without requiring a deployment.
process.env.NEXT_PUBLIC_SITE_ROUTING = JSON.stringify(
  resolveSites("resume", {
    VERCEL_ENV: "preview",
    VERCEL_BRANCH_URL: "benoror-resume-git-test-team.vercel.app",
  }),
)
const { buildResumeMarkdown } = await import("../lib/resumeMarkdown.ts")
const urls = await import("../lib/resumeUrls.ts")

test("résumé variants and downloaded Markdown use the preview sites, not the canonical base", () => {
  const canonical = urls.getAbsoluteResumeUrl("example")
  const md = buildResumeMarkdown(BASE_RESUME_DOCUMENT, canonical)
  assert.equal(canonical, "https://resume.benoror.com/example")
  assert.ok(md.includes("[resume@benoror.com](mailto:resume@benoror.com)"))
  assert.ok(!md.includes("hello@benoror.com"))
  assert.ok(!md.includes("benoror+cv@gmail.com"))
  assert.ok(md.includes("](https://benoror-git-test-team.vercel.app)"))
  assert.ok(md.includes("](https://benoror-resume-git-test-team.vercel.app/example#ai-tools)"))
  assert.doesNotMatch(md, /\]\(https?:\/\/(www|resume)\.benoror\.com/)
})

test("same-app downloads and cover letters stay relative; absolute public metadata stays stable", () => {
  assert.equal(urls.getResumeMarkdownPath("example"), "/example/resume.md")
  assert.equal(urls.getCoverLetterPath("example"), "/example/cover-letter")
  assert.equal(urls.getAbsoluteResumePdfUrl(), "https://resume.benoror.com/pdf/Ben%20Orozco%20-%20Resume.pdf")
  assert.equal(
    urls.getAbsoluteCoverLetterPdfUrl(),
    "https://resume.benoror.com/pdf/Ben%20Orozco%20-%20Cover%20Letter.pdf",
  )
})
