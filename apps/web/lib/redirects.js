import { PRODUCTION, siteHref } from "@workspace/utils/sites";

const WEB_REDIRECT_ROUTES = [
  ["/pop-podcast", PRODUCTION.podcast],
  ["/poppod", PRODUCTION.podcast],
  ["/blog", PRODUCTION.blog],
  ["/resume", PRODUCTION.resume],
  ["/cv", PRODUCTION.resume],
  ["/notes", PRODUCTION.notes],
  ["/talks", `${PRODUCTION.portfolio}?tab=media`],
];

/**
 * @param {ReturnType<import("@workspace/utils/sites").resolveSites>} sites
 */
export function buildWebRedirects(sites) {
  return WEB_REDIRECT_ROUTES.flatMap(([source, href]) => {
    const destination = siteHref(sites, href);
    return destination ? [{ source, destination, permanent: sites.production }] : [];
  });
}
