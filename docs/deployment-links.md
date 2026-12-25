# Links between the three deployments

`benoror` (`apps/web`) and `benoror-resume` (`apps/resume`) are separate Next.js apps. `benoror-notes` (`apps/notes`) serves static Quartz output with `cleanUrls`. There is no `/resume` or `/notes` proxy on the website.

| Destination | Production | Preview / local |
| --- | --- | --- |
| Home | `www.benoror.com` (the Notes footer uses `benoror.com`) | `/` on web, web origin from other apps |
| Portfolio, podcast, feed | `portfolio.benoror.com`, `podcast.benoror.com`, `feed.benoror.com` | `/portfolio`, `/podcast`, `/feed` on web, including detail paths, query and hash |
| RSS | `feed.benoror.com/feed.rss` | Web `/feed.rss` and `/feed.xml` |
| Résumé, CV, cover letters, PDFs and Markdown | `resume.benoror.com`, `cv.benoror.com` | Résumé project, preserving the path and fragment |
| Notes | `notes.benoror.com` | Notes project, including `/index.xml` |
| Blog and dotfiles | `blog.benoror.com`, `dotfiles.benoror.com` | Their external destinations: Bear Blog and GitHub |

## Choosing a deployment

[The resolver](../packages/utils/src/sites.js) runs in the Next configs and Quartz. Next embeds only the resolved public origins and routing mode in `NEXT_PUBLIC_SITE_ROUTING` for identical server and client output. Do not set that generated variable manually. Turbo hashes the inputs.

- Only an explicit `production` deployment uses the public domains. `VERCEL_ENV` takes precedence, followed by its framework-prefixed equivalent, the target environment and `DEPLOYMENT_ENV` for other hosts. `NODE_ENV=production` alone just means an optimized build.
- For local development run all three apps with `pnpm dev` on Node 22. Web, résumé and Notes use HTTP ports `3000`, `3001` and `3002`. A local `next build` without deployment variables uses the same defaults. Run the résumé server on port `3001` if using `next start` directly.
- On Vercel, enable [system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables) for each project. Same-app navigation is relative. For another project, resolution prefers an explicit override, then a [Related Projects](https://vercel.com/docs/monorepos#how-to-link-projects-together-in-a-monorepo) preview host if configured, then the matching `-git-` [branch alias](https://vercel.com/docs/deployments/generated-urls) from `VERCEL_BRANCH_URL`. Inference requires the standard project names, team and `.vercel.app` suffix and a DNS label of at most 63 characters. `VERCEL_URL` is used only for the current app; deployment hashes are not shared between projects.

**If a preview is missing:** check the PR's deployment list. Vercel can [skip unaffected projects](https://vercel.com/docs/monorepos#skipping-unaffected-projects). A branch alias is not proof that a peer deployed. Build the skipped project on that branch or set the corresponding `NEXT_PUBLIC_WEB_URL`, `NEXT_PUBLIC_RESUME_URL` or `NEXT_PUBLIC_NOTES_URL` in the **linking** project, scoped to that Preview branch, and rebuild it. Use a public HTTPS origin without paths, credentials or query strings. These overrides also cover custom domains, shortened aliases and CLI builds. Local overrides may use HTTP. Production ignores overrides.

When no reliable peer origin exists, navigation omits that destination instead of linking to production, localhost or a nonexistent mount. Protected previews still require normal access. If Notes RSS is unavailable at build time, the other feed sources remain usable; the web feed revalidates after 30 minutes.

## Adding a link

Use the public identity in `LINKS` for canonical data and `navigationHref` from `@workspace/data/shared/navigation` for rendered links. Use `absoluteHref` for feed documents and downloads. Keep metadata bases, canonicals, Open Graph URLs, sitemaps, robots and canonical source lists independent of preview hosting. `QUARTZ_BASE_URL` is a host-only canonical override, not a peer URL. Notes resolves links only against published pages and offers Markdown downloads only for actual source files.

After `pnpm install --frozen-lockfile`, build `@workspace/utils` and `@workspace/data` first. Run `pnpm -r --if-present test` for the environment matrix, feed links, résumé exports, Quartz resolution and existing suites.
