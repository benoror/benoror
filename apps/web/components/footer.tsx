"use client"

import { Github } from "lucide-react"
import { useAppTheme } from "@/hooks/use-app-theme"
import { getClasses } from "./footer.theme"
import { SocialIcons } from "./ui/social-icons"

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { themeKind } = useAppTheme()
  const classes = getClasses(themeKind)

  return (
    <footer id="footer" className={`scroll-mt-24 py-12 border-t ${classes.root}`}>
      <div className="container mx-auto px-4 flex flex-col items-center gap-6 text-center">
        <SocialIcons iconClassName={classes.icon} />
        <div className={`text-sm flex flex-col items-center gap-4 max-w-full ${classes.text}`}>
          <a
            href="https://github.com/benoror/benoror"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs hover:underline underline-offset-4"
          >
            Made with TypeScript, React, Next.js, Tailwind and shadcn/ui{" "}
            <Github className="w-4 h-4 mx-1 mb-1 inline" />
          </a>
          <div>© {currentYear} Ben Orozco. All rights reserved.</div>
          <code className={`text-xs max-w-full [overflow-wrap:anywhere] ${classes.code}`}>
            nostr (
            <a
              href="https://primal.net/p/nprofile1qqsyr8m0f9sjjv5t3jzm29ry8faddqxfeguku477krth3decu8w0q2ctsxua2"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              primal.net
            </a>
            ): npub1gx0k7jtp9yeghry9k52xgwn666qvnj3edetaavxh0zmn3cwu7q4s9v9x06
          </code>
        </div>
      </div>
    </footer>
  )
}
