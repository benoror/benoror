import assert from "node:assert/strict"
import { describe, test } from "node:test"
import type { PortfolioItem } from "@workspace/data/web/portfolio"
import {
  applyFilters,
  EMPTY_FILTERS,
  getFacetOptions,
  parseFilters,
  serializeFilters,
  toggleValue,
} from "./portfolio-filters.ts"

const make = (overrides: Partial<PortfolioItem>): PortfolioItem => ({
  id: "x",
  title: "Title",
  category: "Talk",
  description: "",
  images: [],
  techStack: [],
  role: "",
  section: "talks",
  ...overrides,
})

const items = [
  make({ id: "a", title: "Intro to Git", category: "Talk", venue: "Apptegy Show & Tell", techStack: ["Git", "GitHub"] }),
  make({ id: "b", title: "REST APIs", category: "Talk", venue: "Apptegy Show & Tell", techStack: ["REST", "Git"] }),
  make({ id: "c", title: "Blockstack", category: "Workshop", venue: "Ecaresoft Hack Week", techStack: ["Blockstack"] }),
  make({ id: "d", title: "Rotary", category: "Talk", techStack: ["Blockchain"] }),
]
const ids = (list: PortfolioItem[]) => list.map((item) => item.id)

describe("applyFilters", () => {
  test("no filters returns everything", () => {
    assert.deepEqual(ids(applyFilters(items, EMPTY_FILTERS)), ["a", "b", "c", "d"])
  })

  test("OR within a facet, AND across facets", () => {
    assert.deepEqual(ids(applyFilters(items, { ...EMPTY_FILTERS, category: ["Talk", "Workshop"] })), ["a", "b", "c", "d"])
    assert.deepEqual(ids(applyFilters(items, { ...EMPTY_FILTERS, category: ["Talk"], tag: ["Git"] })), ["a", "b"])
    assert.deepEqual(ids(applyFilters(items, { ...EMPTY_FILTERS, venue: ["Ecaresoft Hack Week"], tag: ["Git"] })), [])
  })

  test("venue filter excludes items without a venue", () => {
    assert.deepEqual(ids(applyFilters(items, { ...EMPTY_FILTERS, venue: ["Apptegy Show & Tell"] })), ["a", "b"])
  })

  test("text query matches title, tags and venue, all terms required", () => {
    assert.deepEqual(ids(applyFilters(items, { ...EMPTY_FILTERS, q: "git" })), ["a", "b"])
    assert.deepEqual(ids(applyFilters(items, { ...EMPTY_FILTERS, q: "hack week" })), ["c"])
    assert.deepEqual(ids(applyFilters(items, { ...EMPTY_FILTERS, q: "git rest" })), ["b"])
  })
})

describe("getFacetOptions", () => {
  test("counts categories and venues, keeps only repeated tags", () => {
    const facets = getFacetOptions(items)
    assert.deepEqual(facets.category, [
      { value: "Talk", count: 3 },
      { value: "Workshop", count: 1 },
    ])
    assert.deepEqual(facets.venue[0], { value: "Apptegy Show & Tell", count: 2 })
    assert.deepEqual(facets.tag, [{ value: "Git", count: 2 }])
  })
})

describe("URL round trip", () => {
  test("serialize then parse restores filters and omits the default tab", () => {
    const filters = { q: "git", category: ["Talk"], venue: ["Apptegy Show & Tell"], tag: ["Git", "REST"] }
    const query = serializeFilters(filters, "talks", "projects")
    const params = new URLSearchParams(query)
    assert.equal(params.get("tab"), "talks")
    assert.deepEqual(parseFilters(params), filters)
    assert.equal(serializeFilters(EMPTY_FILTERS, "projects", "projects"), "")
  })

  test("toggleValue adds and removes", () => {
    assert.deepEqual(toggleValue(["a"], "b"), ["a", "b"])
    assert.deepEqual(toggleValue(["a", "b"], "a"), ["b"])
  })
})
