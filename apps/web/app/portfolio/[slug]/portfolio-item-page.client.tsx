"use client"

import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  ClipboardPlus,
  ExternalLink,
  Github,
  Presentation,
  Youtube,
  type LucideIcon,
} from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import OutrunGrid from "@/components/outrun-hero-background"
import ImageSlider from "@/components/portfolio/image-slider"
import { Badge } from "@workspace/ui/components/badge"
import { useAppTheme } from "@/hooks/use-app-theme"
import { getClasses } from "../../podcast/podcast-page.theme"
import {
  getPortfolioIndexPath,
  getSlidesEmbedUrl,
  getYouTubeEmbedUrl,
  isDirectVideoUrl,
} from "@/lib/portfolio"
import type { PortfolioItem } from "@workspace/data/web/portfolio"

type PortfolioItemPageClientProps = {
  item: PortfolioItem
}

type ExternalLinkItem = {
  label: string
  href: string
  icon: LucideIcon
}

type VideoEmbed = {
  label: string
  href: string
  embedUrl: string
}

function PlatformLink({
  href,
  label,
  icon: Icon,
  classes,
}: ExternalLinkItem & { classes: ReturnType<typeof getClasses> }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 ${classes.chip} ${classes.linkFocus}`}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  )
}

function collectVideoEmbeds(item: PortfolioItem): VideoEmbed[] {
  const entries: { label: string; href: string }[] = []
  if (item.links?.video) {
    entries.push({ label: "Video", href: item.links.video })
  }
  for (const extra of item.links?.videos ?? []) {
    entries.push({ label: extra.label, href: extra.url })
  }

  const embeds: VideoEmbed[] = []
  const seen = new Set<string>()
  for (const entry of entries) {
    const embedUrl = getYouTubeEmbedUrl(entry.href)
    if (!embedUrl || seen.has(embedUrl)) continue
    seen.add(embedUrl)
    embeds.push({ ...entry, embedUrl })
  }
  return embeds
}

function linkPresentation(url: string, fallbackLabel: string, fallbackIcon: LucideIcon): Pick<ExternalLinkItem, "label" | "icon"> {
  try {
    const parsed = new URL(url)
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase()
    if (host === "slides.com" || parsed.pathname.includes("/presentation/")) {
      return { label: "Slides", icon: Presentation }
    }
    if (host === "youtube.com" || host.endsWith(".youtube.com") || host === "youtu.be") {
      return { label: "YouTube", icon: Youtube }
    }
    if (host === "github.com") {
      return { label: "GitHub", icon: Github }
    }
  } catch {
    // keep the fallback
  }
  return { label: fallbackLabel, icon: fallbackIcon }
}

function collectExternalLinks(item: PortfolioItem): ExternalLinkItem[] {
  const links: ExternalLinkItem[] = []
  const seen = new Set<string>()
  const add = (href: string | undefined, label: string, icon: LucideIcon) => {
    if (!href || seen.has(href)) return
    seen.add(href)
    links.push({ href, label, icon })
  }

  if (item.url) {
    const site = linkPresentation(item.url, "Website", ExternalLink)
    add(item.url, site.label, site.icon)
  }
  add(item.links?.github, "GitHub", Github)
  add(item.links?.slides, "Slides", Presentation)
  add(item.links?.video, isDirectVideoUrl(item.links?.video) ? "Demo video" : "YouTube", Youtube)
  for (const extra of item.links?.videos ?? []) {
    add(extra.url, extra.label, Youtube)
  }
  add(item.links?.other, "More", ClipboardPlus)
  return links
}

export function PortfolioItemPageClient({ item }: PortfolioItemPageClientProps) {
  const { themeKind } = useAppTheme()
  const classes = getClasses(themeKind)
  const cover = item.images[0]
  const coverAlt = item.imageAlt ?? item.title
  const videoEmbeds = collectVideoEmbeds(item)
  const directVideo = isDirectVideoUrl(item.links?.video) ? item.links?.video : undefined
  const slidesEmbedUrl = getSlidesEmbedUrl(item.links?.slides ?? item.url)
  const externalLinks = collectExternalLinks(item)
  const captionedGallery = item.gallery ?? []
  const legacySliderImages =
    captionedGallery.length === 0 && item.images.length > 1 ? item.images : []
  const metaParts = [item.category, item.venue, item.circa, item.role].filter(Boolean)
  const versions = item.versions ?? []
  const specs = item.specs ?? []

  return (
    <main className={`min-h-screen flex flex-col ${classes.page}`}>
      {classes.showOutrunGrid && <OutrunGrid />}
      <Navbar />

      <section className="pt-24 flex-1">
        <div className="container mx-auto max-w-6xl px-4 py-12 md:py-20">
          <div className={`${classes.panel} space-y-10`}>
            <Link
              href={getPortfolioIndexPath(item.section)}
              className={`inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 ${classes.link}`}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to portfolio
            </Link>

            <article className="space-y-10">
              {cover ? (
                <div
                  className={`relative aspect-video w-full overflow-hidden rounded-2xl ring-1 ${classes.coverRing}`}
                >
                  <Image
                    src={cover}
                    alt={coverAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 72rem, 100vw"
                    className="object-contain bg-black/20"
                  />
                </div>
              ) : null}

              <header className="space-y-5">
                {metaParts.length > 0 ? (
                  <div
                    className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-sm ${classes.meta}`}
                  >
                    {metaParts.map((part, index) => (
                      <span key={`${part}-${index}`} className="inline-flex items-center gap-3">
                        {index > 0 ? <span aria-hidden="true">·</span> : null}
                        <span className={index === 0 ? "font-semibold" : undefined}>{part}</span>
                      </span>
                    ))}
                  </div>
                ) : null}
                <h1
                  className={`max-w-5xl text-4xl font-bold leading-tight tracking-tighter md:text-5xl lg:text-6xl ${classes.heading} ${classes.headingAccent}`}
                >
                  {item.title}
                </h1>
                {item.status ? (
                  <Badge
                    variant="secondary"
                    className={`rounded-full border px-3 py-1 text-sm font-medium ${classes.chip}`}
                  >
                    {item.status}
                  </Badge>
                ) : null}
                {externalLinks.length > 0 ? (
                  <div className="flex flex-wrap gap-2.5">
                    {externalLinks.map((link) => (
                      <PlatformLink key={link.href} {...link} classes={classes} />
                    ))}
                  </div>
                ) : null}
              </header>

              <section className="space-y-4">
                <h2 className={`text-2xl font-semibold tracking-tight ${classes.heading}`}>
                  About
                </h2>
                <p className={`max-w-5xl text-lg leading-relaxed ${classes.body}`}>
                  {item.description}
                </p>
                {item.techStack.length > 0 ? (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.techStack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className={`rounded-full border px-3 py-1 text-sm font-medium ${classes.chip}`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                ) : null}
              </section>

              {versions.length > 0 ? (
                <section className="space-y-4" aria-label="Versions">
                  <h2 className={`text-2xl font-semibold tracking-tight ${classes.heading}`}>
                    Versions
                  </h2>
                  <ol className="space-y-4">
                    {[...versions].reverse().map((entry) => (
                      <li
                        key={entry.version}
                        className={`rounded-2xl border p-4 md:p-5 space-y-3 ${classes.card}`}
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge
                            variant="secondary"
                            className={`rounded-full border px-3 py-1 text-sm font-medium ${classes.chip}`}
                          >
                            {entry.version}
                          </Badge>
                          {entry.status ? (
                            <Badge
                              variant="outline"
                              className={`rounded-full border px-3 py-1 text-sm font-medium ${classes.chip}`}
                            >
                              {entry.status}
                            </Badge>
                          ) : null}
                          {entry.date ? (
                            <span className={`text-sm ${classes.meta}`}>{entry.date}</span>
                          ) : null}
                        </div>
                        <p className={`text-base leading-relaxed ${classes.body}`}>{entry.notes}</p>
                        {entry.url ? (
                          <a
                            href={entry.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 ${classes.chip} ${classes.linkFocus}`}
                          >
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            {entry.urlLabel ?? "Files"}
                          </a>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                </section>
              ) : null}

              {specs.length > 0 ? (
                <section className="space-y-4" aria-label="Specs">
                  <h2 className={`text-2xl font-semibold tracking-tight ${classes.heading}`}>
                    Specs
                  </h2>
                  <dl
                    className={`overflow-hidden rounded-2xl border divide-y divide-current/10 ${classes.card}`}
                  >
                    {specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(10rem,14rem)_1fr] sm:gap-4 sm:px-5"
                      >
                        <dt className={`text-sm font-semibold ${classes.heading}`}>{spec.label}</dt>
                        <dd className={`text-sm leading-relaxed ${classes.body}`}>{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ) : null}

              {directVideo ? (
                <section className="space-y-4" aria-label="Demo video">
                  <h2 className={`text-2xl font-semibold tracking-tight ${classes.heading}`}>
                    Demo
                  </h2>
                  <video
                    src={directVideo}
                    controls
                    playsInline
                    className="aspect-video w-full rounded-2xl border-0 bg-black"
                  >
                    <a href={directVideo}>Download the demo video</a>
                  </video>
                </section>
              ) : null}

              {videoEmbeds.length > 0 ? (
                <section className="space-y-6" aria-label="Videos">
                  <h2 className={`text-2xl font-semibold tracking-tight ${classes.heading}`}>
                    {videoEmbeds.length > 1 ? "Videos" : "Video"}
                  </h2>
                  {videoEmbeds.map((video) => (
                    <div key={video.embedUrl} className="space-y-2">
                      {videoEmbeds.length > 1 ? (
                        <h3 className={`text-lg font-medium ${classes.heading}`}>
                          {video.label}
                        </h3>
                      ) : null}
                      <iframe
                        src={video.embedUrl}
                        title={video.label}
                        width="100%"
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                        className="aspect-video w-full rounded-2xl border-0"
                      />
                    </div>
                  ))}
                </section>
              ) : null}

              {slidesEmbedUrl ? (
                <section className="space-y-4" aria-label="Slides">
                  <h2 className={`text-2xl font-semibold tracking-tight ${classes.heading}`}>
                    Slides
                  </h2>
                  <iframe
                    src={slidesEmbedUrl}
                    title={`Slides for ${item.title}`}
                    width="100%"
                    loading="lazy"
                    allowFullScreen
                    className="aspect-[4/3] w-full rounded-2xl border-0"
                  />
                </section>
              ) : null}

              {captionedGallery.length > 0 ? (
                <section className="space-y-4" aria-label="Gallery">
                  <h2 className={`text-2xl font-semibold tracking-tight ${classes.heading}`}>
                    Gallery
                  </h2>
                  <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {captionedGallery.map((image) => (
                      <li key={image.src} className="space-y-2">
                        <div
                          className={`overflow-hidden rounded-2xl ring-1 bg-black/20 ${classes.coverRing}`}
                        >
                          <Image
                            src={image.src}
                            alt={image.alt}
                            width={image.width}
                            height={image.height}
                            sizes="(min-width: 1024px) 28rem, (min-width: 640px) 45vw, 100vw"
                            className="h-auto w-full object-contain"
                          />
                        </div>
                        <p className={`text-sm leading-relaxed ${classes.meta}`}>{image.caption}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {legacySliderImages.length > 0 ? (
                <section className="space-y-4" aria-label="Gallery">
                  <h2 className={`text-2xl font-semibold tracking-tight ${classes.heading}`}>
                    Gallery
                  </h2>
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
                    <ImageSlider
                      images={legacySliderImages}
                      alt={coverAlt}
                      autoplayInterval={4000}
                      className="h-full"
                      prioritizeFirstImage
                    />
                  </div>
                </section>
              ) : null}
            </article>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
