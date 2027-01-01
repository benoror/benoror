import assert from "node:assert/strict"
import { test } from "node:test"
import { PERSONAL } from "@workspace/data/shared/profile"
import { buildLlmsTxt } from "./llms-txt.ts"

test("llms.txt answers who Ben is, what he does, and how to reach him", () => {
  const text = buildLlmsTxt()

  assert.ok(text.includes("Ben Orozco"))
  assert.ok(text.includes("Monterrey, Mexico"))
  assert.ok(text.includes("hello@benoror.com"))
  assert.ok(text.includes("https://podcast.benoror.com"))
  assert.ok(text.includes("https://portfolio.benoror.com"))
  assert.ok(text.includes("https://resume.benoror.com"))
  assert.ok(text.includes("https://notes.benoror.com"))
  assert.ok(!text.includes(PERSONAL.private_email))
  assert.ok(!text.includes("laloma"))
  assert.ok(!text.includes("\u2014"))
})
