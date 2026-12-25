"use client"

import { HOME, SKILLS, INTERESTS, LINKS } from "@workspace/data/shared/profile"
import HomePanel from "./home-panel"
import styles from "./panel.module.css"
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
            className={`underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 ${linkClassName}`}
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
    <HomePanel
      id="about"
      title="About Me"
      index="ABOUT_ME · 01"
      panel={classes.panel}
      heading={classes.heading}
    >
      <div data-reveal="copy" className="space-y-4">
        {HOME.about_me.split("\n\n").map((paragraph, index) => (
          <AboutParagraph
            key={index}
            text={paragraph}
            className={`leading-relaxed text-left ${classes.body}`}
            linkClassName={`${classes.link} ${classes.linkFocus}`}
          />
        ))}
      </div>

      <div className={`grid md:grid-cols-2 gap-8 text-center ${styles.columns}`}>
        <div className="space-y-4">
          <h3 className={`text-xl font-semibold ${classes.heading}`}>Skills</h3>
          <ul data-reveal="items" className={`space-y-2 ${classes.body}`}>
            {SKILLS.map((skill, index) => (
              <li key={index}>
                <ExternalLink
                  href={`${LINKS.resume.url}#${skill.slug}`}
                  target="_blank"
                  className={`underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 ${classes.link} ${classes.linkFocus}`}
                >
                  {skill.name}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className={`text-xl font-semibold ${classes.heading}`}>Interests</h3>
          <ul data-reveal="items" className={`space-y-2 ${classes.body}`}>
            {INTERESTS.map((interest, index) => (
              <li key={index}>{interest}</li>
            ))}
          </ul>
        </div>
      </div>
    </HomePanel>
  )
}
