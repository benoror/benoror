"use client"

import { HOME, SKILLS, INTERESTS, LINKS } from "@workspace/data/shared/profile"
import { motion } from "framer-motion"
import ExternalLink from "@/components/ui/external-link"
import { useAppTheme } from "@/hooks/use-app-theme"
import { getClasses } from "./about.theme"


const MARKDOWN_LINK = /(\[[^\]]+\]\([^)]+\))/g

function AboutParagraph({
  text,
  className,
  linkClassName,
}: {
  text: string
  className: string
  linkClassName: string
}) {
  const parts = text.split(MARKDOWN_LINK)
  return (
    <p className={className}>
      {parts.map((part, index) => {
        const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
        if (!match) {
          return part
        }

        return (
          <ExternalLink
            key={`${match[2]}-${index}`}
            href={match[2]}
            target="_blank"
            showIcon={false}
            className={`transition-colors hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 ${linkClassName}`}
          >
            {match[1]}
          </ExternalLink>
        )
      })}
    </p>
  )
}

export default function About() {
  const { themeKind } = useAppTheme()
  const classes = getClasses(themeKind)

  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className={`max-w-4xl mx-auto space-y-8 ${classes.panel}`}
        >
          <h2 className={`text-3xl md:text-4xl font-bold tracking-tighter text-center ${classes.heading}`}>About Me</h2>

          <div className="space-y-4">
            {HOME.about_me.split("\n\n").map((paragraph, index) => (
              <AboutParagraph
                key={index}
                text={paragraph}
                className={`leading-relaxed text-left md:text-justify ${classes.body}`}
                linkClassName={`${classes.linkHover} ${classes.linkFocus}`}
              />
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 text-center">
            <div className="space-y-4">
              <h3 className={`text-xl font-semibold ${classes.heading}`}>Skills</h3>
              <ul className={`space-y-2 ${classes.body}`}>
                {SKILLS.map((skill, index) => (
                  <li key={index}>
                    <ExternalLink
                      href={`${LINKS.resume.url}#${skill.slug}`}
                      target="_blank"
                      className={`transition-colors hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 ${classes.linkHover} ${classes.linkFocus}`}
                    >
                      {skill.name}
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className={`text-xl font-semibold ${classes.heading}`}>Interests</h3>
              <ul className={`space-y-2 ${classes.body}`}>
                {INTERESTS.map((interest, index) => (
                  <li key={index}>{interest}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
