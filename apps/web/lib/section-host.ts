import { SECTION_PATHS } from "@workspace/utils/sites";

const PASSTHROUGH_PREFIXES = [
  "/_next",
  "/api",
  "/images",
  "/favicon",
  "/icon",
  "/robots",
  "/sitemap",
];

export type SectionHostRoute =
  | { action: "next" }
  | { action: "redirect" | "rewrite"; pathname: string };

export function getSectionHostRoute(
  host: string,
  pathname: string,
): SectionHostRoute | null {
  const sectionRoot = SECTION_PATHS.get(host);
  if (!sectionRoot) return null;

  if (
    PASSTHROUGH_PREFIXES.some(
      (prefix) =>
        pathname === prefix || pathname.startsWith(`${prefix}/`),
    )
  ) {
    return { action: "next" };
  }

  if (
    sectionRoot === "/feed" &&
    (pathname === "/feed.rss" || pathname === "/feed.xml")
  ) {
    return { action: "next" };
  }

  if (sectionRoot === "/podcast" || sectionRoot === "/portfolio") {
    if (
      pathname === sectionRoot ||
      pathname.startsWith(`${sectionRoot}/`)
    ) {
      return {
        action: "redirect",
        pathname: pathname.slice(sectionRoot.length) || "/",
      };
    }

    return {
      action: "rewrite",
      pathname:
        pathname === "/" || pathname === ""
          ? sectionRoot
          : `${sectionRoot}${pathname}`,
    };
  }

  if (
    pathname === sectionRoot ||
    pathname.startsWith(`${sectionRoot}/`)
  ) {
    return { action: "next" };
  }

  return {
    action: "rewrite",
    pathname: sectionRoot,
  };
}
