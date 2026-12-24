import { resolveSites, siteHref } from "@workspace/utils/sites";

// Next inlines the same build-time snapshot into server and browser modules.
// The fallback also supports the package's standalone Node scripts and tests.
const sites: ReturnType<typeof resolveSites> = process.env.NEXT_PUBLIC_SITE_ROUTING
  ? JSON.parse(process.env.NEXT_PUBLIC_SITE_ROUTING)
  : resolveSites("web", process.env);

export function navigationHref(url: string) {
  return siteHref(sites, url);
}

/** Feeds, downloaded documents and server-side requests need absolute URLs. */
export function absoluteHref(url: string) {
  return siteHref(sites, url, { absolute: true });
}
