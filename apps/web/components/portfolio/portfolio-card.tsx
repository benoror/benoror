"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, ExternalLink, Github, Youtube, ClipboardPlus, Presentation } from "lucide-react"
import type { PortfolioItem } from "@workspace/data/web/portfolio"
import ImageSlider from "./image-slider"
import { Badge } from "@workspace/ui/components/badge"
import { useAppTheme } from "@/hooks/use-app-theme"
import { getPortfolioItemPath } from "@/lib/portfolio"
import { getClasses } from "./portfolio-card.theme"
import { useAmbientMotion } from "../ambient-motion"
import styles from "./cards.module.css"

interface PortfolioCardProps {
  item: PortfolioItem
  prioritizeImage?: boolean
}

export default function PortfolioCard({ item, prioritizeImage = false }: PortfolioCardProps) {
  const { themeKind, isOutrun } = useAppTheme()
  const { paused } = useAmbientMotion()
  const classes = getClasses(themeKind)
  const detailHref = getPortfolioItemPath(item.id)

  // The Outrun metadata line uses type instead of decorative emoji prefixes.
  const label = (value: string) => isOutrun ? value.replace(/^[^\p{L}\p{N}]+/u, "") : value
  const useSlider = item.images.length > 0

  return (
    <motion.div
      className={`border rounded-lg overflow-hidden ${classes.root} ${styles.card}`}
      initial={paused ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: paused ? 0 : 0.5 }}
      whileHover={paused ? undefined : {
        y: isOutrun ? -3 : -8,
        boxShadow: classes.hoverShadow,
        transition: { duration: 0.3 },
      }}
      data-animated={!paused}
    >
      <div className="relative">
        <div className={`relative h-48 overflow-hidden ${styles.preview}`}>
          <div className={`h-full w-full ${styles.artwork}`}>
            {useSlider ? (
              <ImageSlider
                images={item.images}
                alt={item.imageAlt ?? item.title}
                autoplayInterval={3000}
                className="h-full"
                prioritizeFirstImage={prioritizeImage}
              />
            ) : (
              <Image
                src={item.images[0] || "/placeholder.svg"}
                alt={item.imageAlt ?? item.title}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, calc(100vw - 6rem)"
                className="object-fill justify-start"
              />
            )}
          </div>
          <Link
            href={detailHref}
            className={`absolute inset-0 z-[5] ${styles.imageLink}`}
          >
            <span className="sr-only">View {item.title}</span>
          </Link>

          {item.icon ? (
            <div className={`absolute h-16 w-16 top-4 left-4 rounded-full border-2 ring-2 flex items-center justify-center ${classes.iconWrap} ${styles.icon}`}>
              <Image
                src={item.icon}
                alt=""
                fill
                sizes="64px"
                className="rounded-full p-2"
              />
            </div>
          ) : null}

          <div className={`absolute inset-0 pointer-events-none ${classes.imageOverlay}`} />
        </div>
        <div className={styles.byline}>
          <div className="absolute bottom-0 left-0 p-4">
            <Badge variant="outline" className={`${classes.badge} mr-2`}>
              {label(item.category)}
            </Badge>
            <Badge variant="outline" className={classes.badge}>
              {label(item.role)}
            </Badge>
          </div>
          {item.circa && (
            <div className="absolute bottom-0 right-0 p-4">
              <Badge variant="outline" className={classes.yearBadge}>
                {item.circa}
              </Badge>
            </div>
          )}
        </div>
      </div>

      <div className={`p-5 space-y-4 ${styles.body}`}>
        <h3
          className={`text-xl font-semibold transition-colors ${classes.title}`}
        >
          <Link href={detailHref} className="hover:no-underline">{item.title}</Link>
        </h3>
        {item.venue ? <p className={`-mt-2 text-xs font-medium ${classes.venue}`}>{item.venue}</p> : null}
        <p className={`text-sm leading-relaxed line-clamp-2 min-h-[2.8rem] ${classes.description}`}>{item.description}</p>

        <div className="flex flex-wrap gap-2">
          {item.techStack.map((tech) => (
            <Badge key={tech} variant="secondary" className={classes.tech}>
              {tech}
            </Badge>
          ))}
        </div>

        <div className={`flex justify-between pt-3 border-t mt-3 ${classes.divider} ${styles.footer}`}>
          <div className="flex space-x-3">
            {item.url && item.url !== item.links?.video && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`transition-colors ${classes.link}`}
                aria-label={`Visit ${item.title}`}
              >
                <ExternalLink size={18} />
              </a>
            )}
            {item?.links?.github && (
              <a
                href={item?.links?.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`transition-colors ${classes.link}`}
                aria-label={`GitHub repository for ${item.title}`}
              >
                <Github size={18} />
              </a>
            )}
            {item?.links?.slides && item.links.slides !== item.url && (
              <a
                href={item.links.slides}
                target="_blank"
                rel="noopener noreferrer"
                className={`transition-colors ${classes.link}`}
                aria-label={`Slides for ${item.title}`}
              >
                <Presentation size={18} />
              </a>
            )}
            {item?.links?.video && (
              <a
                href={item?.links?.video}
                target="_blank"
                rel="noopener noreferrer"
                className={`transition-colors ${classes.link}`}
                aria-label={`Video for ${item.title}`}
              >
                <Youtube size={18} />
              </a>
            )}
            {item?.links?.videos?.map((video) => (
              <a
                key={video.url}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`transition-colors ${classes.link}`}
                aria-label={`Video: ${video.label}`}
                title={video.label}
              >
                <Youtube size={18} />
              </a>
            ))}
            {item?.links?.other && (
              <a
                href={item?.links?.other}
                target="_blank"
                rel="noopener noreferrer"
                className={`transition-colors ${classes.link}`}
                aria-label={`Other for ${item.title}`}
              >
                <ClipboardPlus size={18} />
              </a>
            )}
          </div>
          <motion.div
            className={`text-sm font-medium transition-colors ${classes.link}`}
            whileHover={paused ? undefined : { scale: 1.05 }}
            whileTap={paused ? undefined : { scale: 0.95 }}
          >
            <Link href={detailHref} className="inline-flex items-center gap-2 hover:no-underline">
              View {isOutrun && <ArrowRight size={16} aria-hidden="true" />}
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

