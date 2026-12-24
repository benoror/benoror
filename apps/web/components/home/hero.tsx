"use client"

import { navigationHref } from "@workspace/data/shared/navigation"
import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowUpRight, MapPin, Shuffle } from "lucide-react"
import { HOME, LINKS } from "@workspace/data/shared/profile"
import { SocialIcons } from "../ui/social-icons"
import OutrunGrid from "@/components/outrun-hero-background"
import { useAppTheme } from "@/hooks/use-app-theme"
import { getClasses } from "./hero.theme"
import DriveRail from "./drive-rail"
import styles from "./home.module.css"

const portraits = [
  "ben-bw.jpeg",
  "cyberpunk.jpg",
  "himekawa5.jpg",
  "1ff66dbc-9c8b-4526-84dc-89d4f46ef8b0.jpg",
  "Gemini_Generated_Image_8mdk0g8mdk0g8mdk.png",
  "himekawa2.jpg",
  "himekawa4.jpg",
]

function Portrait() {
  const [index, setIndex] = useState(0)
  return (
    <button
      type="button"
      className={styles.portrait}
      aria-label="Next portrait of Ben Orozco"
      title="Next portrait"
      onClick={() => setIndex((i) => (i + 1) % portraits.length)}
    >
      <span className={styles.photo}>
        <Image
          key={index}
          src={`/images/ben/${portraits[index]}`}
          alt="Ben Orozco"
          fill
          priority={index === 0}
          quality={90}
          sizes="(max-width: 879px) 180px, 280px"
          className="object-cover"
        />
      </span>
      <span className={styles.shuffle}>
        <Shuffle size={13} aria-hidden="true" />
      </span>
    </button>
  )
}

function LocalTime() {
  const [time, setTime] = useState("")
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "America/Monterrey",
      hour: "2-digit",
      minute: "2-digit",
    })
    let timer: number
    const update = () => {
      window.clearTimeout(timer)
      if (document.hidden) return
      setTime(clock.format(Date.now()))
      timer = window.setTimeout(update, 60000 - (Date.now() % 60000))
    }
    update()
    document.addEventListener("visibilitychange", update)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener("visibilitychange", update)
    }
  }, [])

  return (
    <div className={styles.location}>
      <span>
        <MapPin aria-hidden="true" size={14} />
        Monterrey, MX
      </span>
      <span>
        <time>{time || "--:--"}</time> local time
      </span>
    </div>
  )
}

export default function Hero() {
  const { themeKind } = useAppTheme()
  const classes = getClasses(themeKind)

  return (
    <section id="top" className={`${styles.hero} scroll-mt-24 ${classes.section}`}>
      {classes.showOutrunGrid && <OutrunGrid />}
      <div className={`container mx-auto px-4 ${styles.stage}`}>
        <div className={styles.identity}>
          <Portrait />
          <LocalTime />
        </div>
        <div className={styles.intro}>
          <h1 className={styles.heroText}>{HOME.title}</h1>
          <p className={classes.subtitle}>{HOME.header}</p>
        </div>
        <div className={styles.actions}>
          <Link href={navigationHref(LINKS.portfolio.url) ?? "/portfolio"} className={classes.primaryButton}>
            View Portfolio <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
          <a href="#about" className={classes.secondaryButton}>
            Learn More <ArrowDown aria-hidden="true" size={17} />
          </a>
        </div>
        <SocialIcons
          iconClassName={classes.socialIcon}
          containerClassName={`${styles.links} ${classes.socialPanel}`}
        />
      </div>
      {classes.showOutrunGrid && <DriveRail />}
    </section>
  )
}
