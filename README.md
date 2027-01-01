<div align="center">
  <h1>Ben Orozco</h1>
  <a href="https://benoror.com/">
     <kbd>
       <img alt="Ben Orozco" src="https://www.benoror.com/images/ben/ben-bw.jpeg" width="128" style="border-radius: 128px;" />
     </kbd>
  </a>
</div>

## About me

I'm Ben Orozco, a hands-on engineering leader and builder based in Monterrey.

These days a lot of my building time goes into agentic engineering: pushing the domain language into the codebases ([DDD](https://martinfowler.com/bliki/DomainDrivenDesign.html)) and building verification loops so AI agents ship reliable software alongside engineers. I care about teams that own problems instead of following steps, simplicity that scales, and shipping things people actually use.

I led engineering at [Apptegy](https://www.apptegy.com), was CTO at [HealthTree](https://www.healthtree.org) and [Ecaresoft](https://www.ecaresoft.com) ([Nimbo](https://www.nimbo-x.com)), and founded [BaseQL](https://www.baseql.com), a developer tool that was acquired. On the side I ship [Inbundly](https://inbundly.com) and host [Pursuit of Polymathy Podcast](https://podcast.benoror.com).

- 📑 Resume: [resume.benoror.com](https://resume.benoror.com/) [<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/PDF_file_icon.svg/960px-PDF_file_icon.svg.png" height="14">](https://resume.benoror.com/pdf/Ben%20Orozco%20-%20Resume.pdf) [Ben Orozco - Resume.pdf](https://resume.benoror.com/pdf/Ben%20Orozco%20-%20Resume.pdf) [<img src="https://www.markdownguide.org/assets/images/markdown-mark-white.svg" height="10">](https://resume.benoror.com/resume.md) [resume.md](https://resume.benoror.com/resume.md)
- ✉️ Cover letter: [resume.benoror.com/cover-letter](https://resume.benoror.com/cover-letter) [<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/PDF_file_icon.svg/960px-PDF_file_icon.svg.png" height="14">](https://resume.benoror.com/pdf/Ben%20Orozco%20-%20Cover%20Letter.pdf) [Ben Orozco - Cover Letter.pdf](https://resume.benoror.com/pdf/Ben%20Orozco%20-%20Cover%20Letter.pdf)
- 📝 Wiki: [notes.benoror.com](https://notes.benoror.com/)
- 💭 Blog: [blog.benoror.com](https://blog.benoror.com/)
- 🧵 Feed: [feed.benoror.com](https://feed.benoror.com) [<img src="https://rss.com/blog/wp-content/uploads/2023/12/1024px-Feed-icon.svg_.png" height="14">](https://feed.benoror.com/feed.rss) [feed.rss](https://feed.benoror.com/feed.rss)
- 🎙️ Podcast: [podcast.benoror.com](https://podcast.benoror.com)
- 🧰 Dotfiles: [dotfiles.benoror.com](https://dotfiles.benoror.com)
- 💬 Site chatbot: ask questions about my background, projects, and writing on [benoror.com/#chat](https://benoror.com/#chat)

![Github Stats](https://github-stats-extended.vercel.app/api?username=benoror&count_private=true&hide=contribs&show_icons=true&theme=nord&show=prs_merged_percentage,issues_authored,issues_commented)

## Projects

Full list: 💼 [portfolio.benoror.com](https://portfolio.benoror.com)

### Open Source

[![Readme Card](https://github-stats-extended.vercel.app/api/pin/?username=benoror&card_width=384&description_lines_count=2&repo=wabridge&show=prs_reviewed,issues_commented)](https://github.com/benoror/wabridge)
[![Readme Card](https://github-stats-extended.vercel.app/api/pin/?username=benoror&card_width=384&description_lines_count=2&repo=inbundly&show=prs_reviewed,issues_commented)](https://github.com/benoror/inbundly)
[![Readme Card](https://github-stats-extended.vercel.app/api/pin/?username=benoror&card_width=384&description_lines_count=2&repo=obsidianos_work&show=prs_reviewed,issues_commented)](https://github.com/benoror/obsidianos_work)
[![Readme Card](https://github-stats-extended.vercel.app/api/pin/?username=benoror&repo=dotfiles&card_width=384&description_lines_count=2&show=prs_reviewed,issues_commented)](https://dotfiles.benoror.com)
[![Readme Card](https://github-stats-extended.vercel.app/api/pin/?username=benoror&repo=gpg.nvim&card_width=384&description_lines_count=2&show=prs_reviewed,issues_commented)](https://github.com/benoror/gpg.nvim)
[![Readme Card](https://github-stats-extended.vercel.app/api/pin/?username=benoror&repo=better-npm-run&card_width=384&description_lines_count=2&show=prs_reviewed,issues_commented)](https://github.com/benoror/better-npm-run)
[![Readme Card](https://github-stats-extended.vercel.app/api/pin/?username=Sundly&repo=sundly&card_width=384&description_lines_count=2&show=prs_reviewed,issues_commented)](https://github.com/Sundly/sundly)
[![Readme Card](https://github-stats-extended.vercel.app/api/pin/?username=benoror&repo=gbadev&card_width=384&description_lines_count=2&show=prs_reviewed,issues_commented)](https://github.com/benoror/gbadev)

## About this codebase

[![Readme Card](https://github-stats-extended.vercel.app/api/pin/?username=benoror&repo=benoror&show_owner=true&theme=nord)](https://github.com/benoror/benoror)

This monorepo powers my personal website: [benoror.com](https://www.benoror.com)

I use it as a playground to experiment with [Web & AI technologies](#tech-stack).

See [links between the three deployments](docs/deployment-links.md) for local development and Vercel Preview setup.

### `apps/`

- 🏠 [`web/`](apps/web) — Website Homepage — [benoror.com](https://benoror.com)
    - 💼 [`portfolio/`](apps/web/app/portfolio) — Portfolio — [portfolio.benoror.com](https://portfolio.benoror.com)
    - 🧵 [`feed`](apps/web/app/feed) — Activity Feed — [feed.benoror.com](https://feed.benoror.com)
- 📑 [`resume/`](apps/resume) — Résumé — [resume.benoror.com](http://resume.benoror.com/)
- 📝 [`notes/`](apps/notes) - Wiki (Obsidian vaults) - [notes.benoror.com](https://notes.benoror.com/)

### `packages/`

- 🎨 [`ui/`](packages/ui) - Components library
- 💿 [`data/`](packages/data) - Centralized data repository & TS types (like [the résumé data](packages/data/src/resume/index.ts))
- 🛠️ [`utils/`](packages/utils) - Misc utilities

### Tech Stack

- [TypeScript](https://www.typescriptlang.org/)/Javascript
- Build system: [Turbo](https://turbo.build/) Monorepo
- Framework: [Next.js](https://nextjs.org/)/[React v19](https://react.dev/)
- Components: [shadcn/ui](https://ui.shadcn.com/)
- CSS styling: [Tailwind v4](https://tailwindcss.com/)
- IDE/AI/Misc tools:
  - [Claude Code](https://claude.com/product/claude-code)
  - [Cursor](https://www.cursor.com/)
  - [v0](https://v0.dev/)
  - [Neovim](https://neovim.io/) / [LazyVim](https://www.lazyvim.org/)
  - [dotfiles.benoror.com](https://dotfiles.benoror.com) / [benoror/dotfiles](https://github.com/benoror/dotfiles)

## Others

- 📃 Cover Letter: [gist.github.com/benoror/0463faf56e81cc36ea2ce9962b9776fe](https://gist.github.com/benoror/0463faf56e81cc36ea2ce9962b9776fe)
