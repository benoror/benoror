import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveSites } from "@workspace/utils/sites";
import { buildWebRedirects } from "./redirects.js";
import { getSectionHostRoute } from "./section-host.ts";

test("rewrites the podcast host root to the internal index", () => {
  assert.deepEqual(getSectionHostRoute("podcast.benoror.com", "/"), {
    action: "rewrite",
    pathname: "/podcast",
  });
});

test("rewrites clean podcast episode paths to the internal route", () => {
  assert.deepEqual(
    getSectionHostRoute("podcast.benoror.com", "/one-map-of-reality"),
    {
      action: "rewrite",
      pathname: "/podcast/one-map-of-reality",
    },
  );
});

test("redirects internal podcast paths to clean subdomain URLs", () => {
  assert.deepEqual(
    getSectionHostRoute("podcast.benoror.com", "/podcast"),
    {
      action: "redirect",
      pathname: "/",
    },
  );
  assert.deepEqual(
    getSectionHostRoute(
      "podcast.benoror.com",
      "/podcast/one-map-of-reality",
    ),
    {
      action: "redirect",
      pathname: "/one-map-of-reality",
    },
  );
});

test("keeps the main-domain podcast fallback path unchanged", () => {
  assert.equal(
    getSectionHostRoute("www.benoror.com", "/podcast"),
    null,
  );
});

test("keeps the existing portfolio host rewrite unchanged", () => {
  assert.deepEqual(getSectionHostRoute("portfolio.benoror.com", "/"), {
    action: "rewrite",
    pathname: "/portfolio",
  });
});

test("rewrites portfolio item paths on the portfolio host to the internal route", () => {
  assert.deepEqual(
    getSectionHostRoute("portfolio.benoror.com", "/smart-contracts"),
    {
      action: "rewrite",
      pathname: "/portfolio/smart-contracts",
    },
  );
});

test("redirects internal portfolio paths to clean subdomain URLs", () => {
  assert.deepEqual(getSectionHostRoute("portfolio.benoror.com", "/portfolio"), {
    action: "redirect",
    pathname: "/",
  });
  assert.deepEqual(
    getSectionHostRoute("portfolio.benoror.com", "/portfolio/smart-contracts"),
    {
      action: "redirect",
      pathname: "/smart-contracts",
    },
  );
});

test("permanently redirects legacy paths on production to their canonical subdomains", () => {
  const productionSites = resolveSites("web", { VERCEL_ENV: "production" });
  const redirects = new Map(
    buildWebRedirects(productionSites).map((entry) => [entry.source, entry]),
  );

  assert.deepEqual(redirects.get("/resume"), {
    source: "/resume",
    destination: "https://resume.benoror.com",
    permanent: true,
  });
  assert.deepEqual(redirects.get("/cv"), {
    source: "/cv",
    destination: "https://resume.benoror.com",
    permanent: true,
  });
  assert.deepEqual(redirects.get("/notes"), {
    source: "/notes",
    destination: "https://notes.benoror.com",
    permanent: true,
  });
  assert.deepEqual(redirects.get("/talks"), {
    source: "/talks",
    destination: "https://portfolio.benoror.com?tab=media",
    permanent: true,
  });
});

test("skips unresolved peer redirects on preview deployments without throwing", () => {
  const previewSites = resolveSites("web", {
    VERCEL_ENV: "preview",
    VERCEL_URL: "benoror-12345.vercel.app",
  });
  const redirects = buildWebRedirects(previewSites);

  assert.ok(redirects.every((entry) => typeof entry.destination === "string" && entry.permanent === false));
  assert.ok(redirects.some((entry) => entry.source === "/talks" && entry.destination === "/portfolio?tab=media"));
});
