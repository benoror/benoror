"use client"

import { navigationHref } from "@workspace/data/shared/navigation"
import { useContext, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Menu, MessageSquareText, Pause, Play, X } from "lucide-react"
import { LINKS } from "@workspace/data/shared/profile"
import { useAppTheme } from "@/hooks/use-app-theme"
import { useAmbientMotion } from "./ambient-motion"
import { OpenChat } from "./chatbot/chatbot-ui"
import { ModeToggle } from "./mode-toggle"
import { getClasses } from "./navbar.theme"
import styles from "./styles.module.css"

const pages = [
  ["Home", LINKS.website.url, false],
  ["Portfolio", LINKS.portfolio.url, false],
  ["Resume", LINKS.resume.url, true],
  ["Blog", LINKS.blog.url, true],
  ["Podcast", LINKS.pop_podcast.url, false],
  ["Notes", LINKS.notes.url, true],
  ["Feed", LINKS.feed_page.url, false],
] as const

type NavbarProps = { home?: boolean; current?: "Portfolio" | "Podcast" | "Feed" }

export default function Navbar({ home = false, current }: NavbarProps) {
  const { themeKind } = useAppTheme()
  const classes = getClasses(themeKind)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const { paused, toggle } = useAmbientMotion()
  const openChat = useContext(OpenChat)
  const playbackLabel = paused ? "Play scene" : "Pause scene"

  useEffect(() => {
    const sync = () => setScrolled(window.scrollY > 10)
    sync()
    window.addEventListener("scroll", sync, { passive: true })
    return () => window.removeEventListener("scroll", sync)
  }, [])

  const controls = `inline-grid place-items-center size-9 cursor-pointer rounded-md ${classes.text}`
  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false)
          trigger.current?.focus()
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      className={`fixed top-0 inset-x-0 z-50 motion-safe:transition-colors ${classes.header(scrolled || open)}`}
    >
      <div className={`container mx-auto px-4 flex items-center justify-between ${styles.navbar}`}>
        <Link
          href={home ? "#top" : navigationHref(LINKS.website.url) ?? "/"}
          aria-label="Ben Orozco home"
          className={`inline-flex items-center gap-2 text-xl font-bold tracking-tighter ${classes.text}`}
        >
          <span className={styles.wordmark} aria-hidden="true">
            <svg viewBox="0 0 46 34" width="43" height="32" fill="none">
              <path
                fill="currentColor"
                d="M8 11a15.6 15.6 0 0 1 30 0zM7.6 12.6h30.8v3.2H7.6zM8 17.8h29.8v2H8zM10 22h26v1H10z"
              />
              <path fill="var(--outrun-night)" d="m0 27 14-12 6 4 7-11 12 15 7 4z" />
              <path
                d="m1 28 13-12 6 4 7-10 14 17h-9l-6-7-9 10H6"
                stroke="var(--outrun-cyan)"
                strokeWidth="2.5"
              />
            </svg>
            benoror
          </span>
          <span className={styles.name}>Ben Orozco</span>
        </Link>
        <div className="flex items-center gap-0.5 sm:gap-2">
          <button
            type="button"
            ref={trigger}
            className={`${controls} order-last lg:hidden`}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="site-links"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav
            id="site-links"
            aria-label="Main"
            className={`${open ? `fixed inset-x-0 top-13 max-h-[calc(100dvh-3.25rem)] overflow-y-auto p-5 ${classes.menuOverlay}` : "hidden"} lg:static lg:flex lg:items-center lg:gap-6 xl:gap-8 lg:bg-transparent lg:overflow-visible lg:p-0 text-sm font-medium`}
          >
            {pages.map(([label, url, external]) => {
              const href = home && label === "Home" ? "#top" : navigationHref(url)
              if (!href) return null
              return (
                <Link
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-current={label === (home ? "Home" : current) ? "page" : undefined}
                  className={`block py-3 lg:py-1 ${styles.navLink} ${classes.text}`}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              )
            })}
          </nav>
          <span className="hidden lg:block h-5 w-px mx-3 bg-current opacity-20" aria-hidden="true" />
          <button
            id="chat-launcher"
            type="button"
            aria-label="Open chat"
            title="Open chat"
            aria-controls="chat-prompt"
            className={controls}
            onClick={() => {
              setOpen(false)
              openChat()
            }}
          >
            <MessageSquareText size={18} />
          </button>
          <button
            type="button"
            aria-label={playbackLabel}
            title={home ? `${playbackLabel} and portraits` : playbackLabel}
            className={`${controls} ${styles.playback}`}
            onClick={toggle}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <ModeToggle />
        </div>
      </div>
    </header>
  )
}
