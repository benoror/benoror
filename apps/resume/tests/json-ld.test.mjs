import assert from "node:assert/strict"
import { test } from "node:test"
import { PERSONAL } from "@workspace/data/shared/profile"
import { buildResumePersonJsonLd, serializeJsonLd } from "../lib/jsonLd.ts"

test("resume Person JSON-LD includes required fields and omits private details", () => {
  const person = buildResumePersonJsonLd()

  assert.equal(person["@context"], "https://schema.org")
  assert.equal(person["@type"], "Person")
  assert.equal(person.name, "Ben Orozco")
  assert.equal(person.jobTitle, "Engineering Leader & Builder")
  assert.equal(person.url, "https://www.benoror.com")
  assert.equal(person.mainEntityOfPage, "https://resume.benoror.com")
  assert.equal(person.image, "https://www.benoror.com/images/ben/ben-bw.jpeg")
  assert.equal(person.email, "mailto:resume@benoror.com")
  assert.deepEqual(person.address, {
    "@type": "PostalAddress",
    addressLocality: "Monterrey",
    addressCountry: "Mexico",
  })
  assert.deepEqual(person.sameAs, [
    "https://github.com/benoror",
    "https://x.com/benoror",
    "https://linkedin.com/in/benoror",
    "https://bsky.app/profile/benoror.bsky.social",
    "https://www.goodreads.com/user/show/7573098",
  ])

  const serialized = serializeJsonLd(person)
  assert.ok(!serialized.includes(PERSONAL.private_email))
  assert.ok(!serialized.includes("hello@benoror.com"))
  assert.ok(!serialized.includes("benoror+cv@gmail.com"))
  assert.ok(!serialized.includes("worksFor"))
  assert.ok(!serialized.includes("laloma"))
})
