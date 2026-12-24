"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { inView, stagger } from "motion"
import { animate } from "motion/mini"
import { useAmbientMotion } from "../ambient-motion"
import styles from "./panel.module.css"

type HomePanelProps = {
  id: string
  title: string
  index: string
  panel: string
  heading: string
  children: ReactNode
}

export default function HomePanel({ id, title, index, panel, heading, children }: HomePanelProps) {
  const root = useRef<HTMLDivElement>(null)
  const { paused } = useAmbientMotion()
  useEffect(() => {
    const el = root.current
    if (!el || paused) return
    // Never ship hidden content. One observer per panel starts native, one-shot
    // animations just before each group enters the viewport, even on a hash jump.
    const animations: ReturnType<typeof animate>[] = []
    const stop = inView(
      el.querySelectorAll("[data-reveal]"),
      (group) => {
        if (group.matches(":focus-within")) return
        if (group.getAttribute("data-reveal") === "heading") {
          animations.push(
            animate(
              group,
              {
                clipPath: ["inset(0 0 100% 0)", "inset(0 0 0% 0)"],
              },
              { duration: 0.32, ease: "easeOut" },
            ),
          )
          return
        }
        const rows = group.querySelectorAll("li, p")
        animations.push(
          animate(
            rows,
            {
              opacity: [0.2, 1],
              transform: ["translateY(7px)", "translateY(0px)"],
            },
            {
              duration: 0.32,
              delay: stagger(0.035, { startDelay: group.matches("ul") ? 0.14 : 0.07 }),
              ease: "easeOut",
            },
          ),
        )
      },
      { margin: "0px 0px 24px 0px" },
    )
    return () => {
      stop()
      animations.forEach((animation) => animation.cancel())
    }
  }, [paused])

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 mb-20 md:mb-28">
      <div className="container mx-auto px-4">
        <div ref={root} className={`max-w-4xl mx-auto space-y-7 ${panel} ${styles.panel}`}>
          <div data-reveal="heading">
            <span className={styles.index} aria-hidden="true">{`// ${index}`}</span>
            <h2
              id={`${id}-title`}
              className={`text-3xl md:text-4xl font-bold tracking-tighter text-center ${heading}`}
            >
              {title}
            </h2>
          </div>
          {children}
        </div>
      </div>
    </section>
  )
}
