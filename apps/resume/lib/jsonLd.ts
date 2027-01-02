import { BASE_RESUME_DOCUMENT } from "@workspace/data/resume"
import { LINKS, PERSONAL } from "@workspace/data/shared/profile"

export const PERSON_IMAGE_URL = `${LINKS.website.url}/images/ben/ben-bw.jpeg`
export const PERSON_JOB_TITLE = "Engineering Leader & Builder"
export const GOODREADS_PROFILE_URL = "https://www.goodreads.com/user/show/7573098"
export const X_PROFILE_URL = "https://x.com/benoror"

export interface PersonJsonLd {
  "@context": "https://schema.org"
  "@type": "Person"
  name: string
  jobTitle: string
  url: string
  mainEntityOfPage: string
  image: string
  email: string
  address: {
    "@type": "PostalAddress"
    addressLocality: string
    addressCountry: string
  }
  sameAs: string[]
}

export function buildResumePersonJsonLd(mainEntityOfPage = LINKS.resume.url): PersonJsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSONAL.short_name,
    jobTitle: PERSON_JOB_TITLE,
    url: LINKS.website.url,
    mainEntityOfPage,
    image: PERSON_IMAGE_URL,
    email: `mailto:${BASE_RESUME_DOCUMENT.about.public_email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Monterrey",
      addressCountry: "Mexico",
    },
    sameAs: [
      LINKS.github.url,
      X_PROFILE_URL,
      LINKS.linkedin.url,
      LINKS.bluesky.url,
      GOODREADS_PROFILE_URL,
    ],
  }
}

export function serializeJsonLd(data: PersonJsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
