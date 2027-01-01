import { HOME, LINKS, PERSONAL } from "@workspace/data/shared/profile"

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
  mainEntityOfPage?: string
  image: string
  email: string
  address: {
    "@type": "PostalAddress"
    addressLocality: string
    addressCountry: string
  }
  sameAs: string[]
}

export function buildPersonJsonLd(options?: { mainEntityOfPage?: string }): PersonJsonLd {
  const jsonLd: PersonJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSONAL.short_name,
    jobTitle: PERSON_JOB_TITLE,
    url: LINKS.website.url,
    image: PERSON_IMAGE_URL,
    email: `mailto:${HOME.public_email}`,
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

  if (options?.mainEntityOfPage) {
    jsonLd.mainEntityOfPage = options.mainEntityOfPage
  }

  return jsonLd
}

export function serializeJsonLd(data: PersonJsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
