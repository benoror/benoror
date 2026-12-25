import { PRODUCTION } from "@workspace/utils/sites";
import { navigationHref } from "../../shared/navigation.js";

export type PortfolioVersion = {
  version: string;
  date?: string;
  status?: string;
  notes: string;
  /** Optional bullet highlights shown inside a version tab panel. */
  highlights?: string[];
  url?: string;
  urlLabel?: string;
};

export type PortfolioSpec = {
  label: string;
  value: string;
};

export type PortfolioGalleryImage = {
  src: string;
  alt: string;
  caption: string;
  /** Intrinsic pixel size so mixed portrait/landscape tiles keep natural aspect. */
  width: number;
  height: number;
};

export type PortfolioModel3D = {
  label: string;
  src: string;
  format?: "glb" | "gltf" | "stl";
  version?: string;
  fileSize?: string;
  dimensions?: string;
  note?: string;
};

export type PortfolioItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  circa?: string;
  images: string[];
  /** Optional alt for the card image. Defaults to the item title. */
  imageAlt?: string;
  icon?: string;
  techStack: string[];
  url?: string;
  /** Event or organization where a talk was given, e.g. "Apptegy Show & Tell". */
  venue?: string;
  links?: {
    github?: string;
    video?: string;
    slides?: string;
    other?: string;
    /** Extra videos beyond the primary `video` link (walkthroughs, related talks). */
    videos?: { label: string; url: string }[];
  };
  role: string;
  section: "projects" | "publications" | "talks";
  /** Optional status badge shown on the detail page only (e.g. "v0.0.2-alpha · CAD only"). */
  status?: string;
  /** Optional version history for the detail page. */
  versions?: PortfolioVersion[];
  /** Optional compact specs for the detail page. */
  specs?: PortfolioSpec[];
  /**
   * Optional captioned gallery for the detail page (full-frame object-contain).
   * When set, the detail page prefers this over the legacy multi-image slider.
   */
  gallery?: PortfolioGalleryImage[];
  /** Optional click-to-load interactive 3D models for the detail page. */
  models3d?: PortfolioModel3D[];
};

export const projectsItems: PortfolioItem[] = [
  {
    id: "controller-tower",
    title: "Active 8 Controller Tower",
    section: "projects",
    category: "3D Print",
    role: "🛠️ Maker",
    circa: "2026",
    images: ["/images/portfolio/controller-tower/cover_16x9.jpg"],
    imageAlt:
      "Active 8 Controller Tower top-tier concept illustration (v0.0.2-alpha, CAD only, not a photo of a physical print)",
    description:
      "A back-to-back tower that holds and displays 8 game controllers across 4 tiers, with a curved headset rest on top. Fully parametric in build123d and designed for a Bambu Lab P2S Combo so every part fits the 256 mm bed and prints support-free. The current version, v0.0.2-alpha, is CAD-only (not yet sliced or physically printed), with fit checked in CAD using controller stand-ins built from published specs and photos.",
    techStack: ["3D Printing", "build123d", "Parametric CAD", "Bambu Lab P2S"],
    status: "v0.0.2-alpha · CAD only",
    versions: [
      {
        version: "v0.0.1-alpha",
        date: "Dec 20, 2026",
        status: "Digital baseline",
        notes:
          "First parametric tower baseline. Digital only: unsliced and not physically printed. Boxy fork cradles, plain octagonal spine, flat weighted base, single pyramid top cap, and 12° showcase tilt. Controller fit used estimated envelopes before realistic stand-in checks.",
        highlights: [
          "Assembled size: 180 x 238 x 614 mm (W x D x H)",
          "Showcase tilt: 12°",
          "Tier pitch: 140 mm",
          "Boxy forks, plain octagonal spine, pyramid top cap",
          "Estimated controller envelopes (pre stand-in fit checks)",
        ],
        url: "https://drive.google.com/drive/folders/1j_bl82lFObcsNvx0rG3SEpn2ho3WgeLe",
        urlLabel: "v0.0.1-alpha files (Drive)",
      },
      {
        version: "v0.0.2-alpha",
        date: "Dec 22, 2026",
        status: "CAD only",
        notes:
          "Locked CAD revision. Still CAD-only: unsliced and not physically printed. Sculpted tapered forks, fluted spine with accent collar rings, stepped plinth, and a 90°-rotated curved U headset rest with a 40 mm taller neck. Renders show colorway S2a; the planned physical print switches Joy-Con spacers to PETG Black while the headset-rest neck stays Silver. Beta follows physical E2E print tests on the Bambu Lab P2S Combo.",
        highlights: [
          "Assembled size: 180 x 253 x 645.1 mm (W x D x H)",
          "Showcase tilt: 20°",
          "Tier pitch: 124 mm",
          "Front retention lip: 8.5 mm (sized for 5° Xbox 360 removal clearance)",
          "Joy-Con spacers: 18 mm with front stop",
          "Headset rest: 90° curved U, +40 mm neck",
          "S2a render colorway (PETG Black spine and forks; PLA Silk+ Silver base, collars, spacers, headset rest)",
          "Print colorway: Joy-Con spacers switch to PETG Black; headset-rest neck stays Silver",
        ],
        url: "https://drive.google.com/drive/folders/1Ci6CJGZb8S0VZ7DiyRF4cTYNPSIvrSW6",
        urlLabel: "v0.0.2-alpha files (Drive)",
      },
    ],
    specs: [
      {
        label: "Design",
        value: "Parametric build123d (Python), params.py single source of truth",
      },
      { label: "Layout", value: "Back-to-back, 4 tiers, 8 controllers" },
      {
        label: "Front (bottom to top)",
        value:
          "Switch 2 Pro, 8BitDo Pro 2, Wii Classic Controller Pro, Switch 1 Joy-Con Grip",
      },
      {
        label: "Back (bottom to top)",
        value:
          "Switch 1 Pro, Wii U Pro, Xbox 360 Wireless, Switch 2 Joy-Con 2 Grip",
      },
      {
        label: "Top",
        value: "Curved U headset rest turned 90°, 40 mm taller neck",
      },
      { label: "Showcase tilt", value: "20°" },
      {
        label: "Front retention lip",
        value: "8.5 mm (sized for 5° Xbox 360 removal clearance)",
      },
      {
        label: "Joy-Con spacers",
        value:
          "18 mm with front stop (reduces forward slide from ~27 mm to 3.2 mm / 2.6 mm)",
      },
      { label: "Tier spacing", value: "124 mm" },
      {
        label: "Render colorway (S2a)",
        value:
          "PETG Black spine & forks; PLA Silk+ Silver base, collars, spacers & headset rest",
      },
      {
        label: "Planned print colorway",
        value:
          "Same S2a, except Joy-Con spacers in PETG Black (headset-rest neck stays Silver)",
      },
      {
        label: "Assembled size",
        value: "180.0 × 253.0 × 645.1 mm (W × D × H)",
      },
      {
        label: "Printer & fit",
        value:
          "Bambu Lab P2S Combo; all parts fit 256 mm bed, support-free, zero CAD clashes",
      },
      {
        label: "Assembly",
        value:
          "Gravity and friction fit, no screws or glue; ~330 cm³ ballast pocket in base",
      },
    ],
    gallery: [
      {
        src: "/images/portfolio/controller-tower/closeup_top_20deg_v1_a_share.jpg",
        alt: "Concept illustration, top tier closeup, not a photo of a physical print",
        caption:
          "Concept illustration, top tier closeup, not a photo of a physical print",
        width: 1600,
        height: 1280,
      },
      {
        src: "/images/portfolio/controller-tower/closeup_top_20deg_v1_b_share.jpg",
        alt: "Concept illustration, alternate top tier closeup, not a photo of a physical print",
        caption:
          "Concept illustration, alternate top tier closeup, not a photo of a physical print",
        width: 1600,
        height: 1280,
      },
      {
        src: "/images/portfolio/controller-tower/full_three_quarter_S2a.png",
        alt: "CAD render, front three-quarter view (S2a colorway)",
        caption: "CAD render, front three-quarter view (S2a colorway)",
        width: 1100,
        height: 1700,
      },
      {
        src: "/images/portfolio/controller-tower/back_three_quarter_S2a.png",
        alt: "CAD render, back three-quarter view (S2a colorway)",
        caption: "CAD render, back three-quarter view (S2a colorway)",
        width: 1100,
        height: 1700,
      },
      {
        src: "/images/portfolio/controller-tower/top_tier_closeup_S2a.png",
        alt: "CAD render, top tier closeup (S2a colorway)",
        caption: "CAD render, top tier closeup (S2a colorway)",
        width: 1800,
        height: 1500,
      },
      {
        src: "/images/portfolio/controller-tower/hero_20deg_v1_a_share.jpg",
        alt: "Concept illustration, front view, not a photo of a physical print",
        caption:
          "Concept illustration, front view, not a photo of a physical print",
        width: 1600,
        height: 2400,
      },
      {
        src: "/images/portfolio/controller-tower/hero_20deg_v1_b_share.jpg",
        alt: "Concept illustration, alternate front angle, not a photo of a physical print",
        caption:
          "Concept illustration, alternate front angle, not a photo of a physical print",
        width: 1067,
        height: 1600,
      },
      {
        src: "/images/portfolio/controller-tower/hero_back_20deg_v1_a_share.jpg",
        alt: "Concept illustration, back view, not a photo of a physical print",
        caption:
          "Concept illustration, back view, not a photo of a physical print",
        width: 1600,
        height: 2400,
      },
      {
        src: "/images/portfolio/controller-tower/hero_back_20deg_v1_b_share.jpg",
        alt: "Concept illustration, alternate back angle, not a photo of a physical print",
        caption:
          "Concept illustration, alternate back angle, not a photo of a physical print",
        width: 1600,
        height: 2400,
      },
    ],
    models3d: [
      {
        label: "Active 8 Controller Tower (assembly)",
        src: "/models/controller-tower/controller_tower_v0.0.2-alpha.glb",
        format: "glb",
        version: "v0.0.2-alpha",
        fileSize: "1.6 MB",
        dimensions: "180 x 253 x 645.1 mm",
        note: "Locked CAD assembly in print colorway (PETG Black and PLA Silk+ Silver).",
      },
    ],
  },
  {
    id: "wabridge",
    title: "wabridge",
    section: "projects",
    category: "Open Source",
    role: "👷‍♂️ Maker",
    circa: "2026",
    url: "https://github.com/benoror/wabridge",
    images: [
      "/images/portfolio/wabridge-demo-poster.png",
      "/images/portfolio/wabridge-logo.svg",
    ],
    icon: "/images/portfolio/wabridge-logo.svg",
    description:
      "An open-source WhatsApp bridge for AI agents that sleep. I built it for my own use and have run it daily for months. A single Go binary keeps a durable append-only local inbox with claim, lease, and done semantics across restarts and machine sleep. Wake pings never carry message content, so data stays local.",
    techStack: ["Go", "WhatsApp", "JSONL", "Local-first", "Open Source"],
    links: {
      github: "https://github.com/benoror/wabridge",
      video:
        "https://github.com/benoror/wabridge/raw/main/docs/media/wabridge-v0.0.1-alpha-wake-loop-grok-example-square.mp4",
      other:
        "https://benoror.bearblog.dev/wabridge-beta-whatsapp-for-ai-agents-that-sleep/",
    },
  },
  {
    id: "inbundly",
    title: "Inbundly",
    section: "projects",
    category: "Open Source",
    role: "👷‍♂️ Maker",
    circa: "2026",
    url: "https://inbundly.com",
    images: [
      "/images/portfolio/inbundly-light.png",
      "/images/portfolio/inbundly-dark.png",
    ],
    icon: "/images/portfolio/icons/inbundly.png",
    description:
      "Google Inbox-style bundles for Gmail — a Manifest V3 browser extension (Chrome + Firefox) that groups email by label into tidy, collapsible bundles, with custom bundles, priority rules, and label colors. A maintained, rebranded fork of teresa-ou/inboxy, shipped to the Chrome Web Store.",
    techStack: ["JavaScript", "Manifest V3", "Webpack", "Jest", "Chrome", "Firefox"],
    links: {
      github: "https://github.com/benoror/inbundly",
      video: "https://www.youtube.com/watch?v=6EjHeNCD-N4",
      other: "https://chromewebstore.google.com/detail/pbfjicjmcpogjlbpljebhhgkgfhbdcga",
    },
  },
  {
    id: "gbadev",
    title: "GBA Dev Museum",
    section: "projects",
    category: "Gaming",
    role: "👷‍♂️ Maker",
    circa: "2001 - 2026",
    url: "https://benoror.github.io/gbadev",
    images: ["/images/portfolio/gbadev-museum.png"],
    icon: "/images/portfolio/icons/GBA Dev.png",
    description:
      "Homebrew Game Boy Advance games I built as a teenager (2001–2003), AI-vibecoded back to life ~25 years later — preserved, recompiled with a modern open-source toolchain, rebuilt around fixed-point physics & a host-side test harness, and wrapped in a versioned interactive cartridge-rack museum.",
    techStack: ["C", "ASM", "GCC", "WASM", "mGBA", "GitHub Pages"],
    links: {
      github: "https://github.com/benoror/gbadev",
      other: "https://pdroms.de/files/nintendo-gameboyadvance-gba/arkanoid-v2-8-beta",
    },
  },
  {
    id: "obsidianos-work",
    title: "ObsidianOS: Work",
    section: "projects",
    category: "Open Source",
    role: "👷‍♂️ Maker",
    circa: "2026",
    url: "https://github.com/benoror/obsidianos_work",
    images: ["/images/portfolio/ObsidianOS-logo.png"],
    description:
      "An Obsidian vault wired with AI agent skills - an agentic operating system for thinkers.",
    techStack: ["JavaScript", "Python", "Shell", "MCP", "Obsidian"],
    links: {
      github: "https://github.com/benoror/obsidianos_work",
      other: "https://x.com/benoror/status/2027980781985939948",
    },
    icon: "/images/portfolio/icons/ObsidianOS-icon.png",
  },
  {
    id: "dotfiles",
    title: "dotfiles",
    section: "projects",
    category: "Open Source",
    role: "👷‍♂️ Maker",
    circa: "2009 - 2026",
    url: navigationHref(PRODUCTION.dotfiles),
    images: ["/images/portfolio/dotfiles.jpg"],
    icon: "/images/portfolio/icons/dotfiles.png",
    description:
      "Personal configs managed with GNU Stow — shell, Neovim, Ghostty, Cursor, and a shared agents hub for Claude/Codex/OpenCode. macOS + NixOS, since 2009.",
    techStack: ["Shell", "GNU Stow", "Neovim", "NixOS", "Makefile", "macOS"],
    links: {
      github: "https://github.com/benoror/dotfiles",
    },
  },
  {
    id: "gpg-nvim",
    title: "gpg.nvim",
    section: "projects",
    category: "Open Source",
    role: "👷‍♂️ Maker",
    url: "https://github.com/benoror/gpg.nvim",
    images: ["/images/portfolio/gpg.nvim.mp4"],
    description: "Editing GPG encrypted files symmetrically in NeoVIM",
    techStack: ["Lua", "Neovim", "GPG"],
    links: {
      github: "https://github.com/benoror/gpg.nvim",
      other: "https://dotfyle.com/plugins/benoror/gpg.nvim",
    },
    circa: "2025",
    icon: "/images/portfolio/icons/nvim.png",
  },
  {
    id: "bloxcraft",
    title: "BloxCraft",
    section: "projects",
    category: "Gaming",
    role: "👷‍♂️ Maker",
    circa: "2025",
    url: "https://benoror.github.io/bloxcraft/",
    images: ["/images/portfolio/bloxcraft.mp4"],
    description:
      "A vibe-coded puzzle game inspired by Bloxorz and based on thomasfriday.com/cuboid.",
    techStack: ["JavaScript", "HTML", "CSS", "Three.js"],
    links: {
      github: "https://github.com/benoror/bloxcraft",
    },
    icon: "/images/portfolio/icons/bloxcraft-icon.png",
  },
  {
    id: "baseql",
    title: "BaseQL",
    section: "projects",
    category: "SaaS",
    role: "👷‍♂️ Maker",
    circa: "2020",
    url: "https://www.baseql.com/",
    images: ["/images/portfolio/baseql.avif"],
    icon: "/images/portfolio/icons/BaseQL.png",
    description:
      "A single GraphQL access point to all your cloud Data from Airtable & Google Sheets",
    techStack: ["GraphQL", "React", "Node", "MongoDB", "AWS"],
    links: {
      github: "https://github.com/BaseQL",
      video: "https://youtu.be/l92O7tqq0iw",
      other: "https://docs.baseql.com",
      videos: [
        {
          label: "BaseQL 2.0: Google Sheets and the free Airtable plan",
          url: "https://www.youtube.com/watch?v=cnkvVJaE47c",
        },
        {
          label: "Installing the BaseQL GraphQL Airtable Custom Block locally",
          url: "https://www.youtube.com/watch?v=edb68AsfJXA",
        },
      ],
    },
  },
  {
    id: "healthtree",
    title: "HealthTree",
    section: "projects",
    category: "SaaS",
    role: "💻 Software Development",
    circa: "2019",
    url: "https://www.healthtree.org",
    images: ["/images/portfolio/healthtree.png"],
    icon: "/images/portfolio/icons/HealthTree.png",
    description:
      "Healthcare platform for helping cancer patients to find their best treatment options",
    techStack: ["Rails", "React", "Heroku", "PostgreSQL", "AWS"],
    links: {
      github: "https://github.com/HealthTree",
    },
  },
  {
    id: "nimbo-x",
    title: "Nimbo",
    section: "projects",
    category: "SaaS",
    role: "💻 Software Development",
    circa: "2016",
    url: "https://www.nimbo-x.com/",
    images: ["/images/portfolio/nimbo-x.png"],
    icon: "/images/portfolio/icons/Nimbo.png",
    description:
      "EHR SaaS product focused in providing the best physician experience for LatAm market",
    techStack: ["Rails", "Ember.js", "Heroku", "PostgreSQL"],
    links: {
      github: "https://github.com/ecaresoft",
    },
  },
  {
    id: "nebula",
    title: "Nebula",
    section: "projects",
    category: "SaaS",
    role: "🚧 Software Architect",
    circa: "2018",
    url: "https://www.usenebula.com/",
    images: ["/images/portfolio/nebula.png"],
    icon: "/images/portfolio/icons/Nebula.png",
    description:
      "Electronic claim management solution for health networks and insurance companies",
    techStack: ["Elixir/Phoenix", "Ember.js", "AWS", "PostgreSQL"],
  },
  {
    id: "taxi-driver",
    title: "Taxi Driver",
    section: "projects",
    category: "Open Source",
    role: "💻 Software Development",
    circa: "2019",
    url: "https://github.com/benoror/taxi-driver",
    images: ["/images/portfolio/taxi-driver.png"],
    icon: "/images/portfolio/icons/Taxi Driver.png",
    description: "🚖 A flexible & international Tax Engine Microservice",
    techStack: ["Node.js", "Micro", "LowDB"],
    links: {
      github: "https://github.com/benoror/taxi-driver",
      other: "https://slides.com/benoror/taxi-driver",
    },
  },
  {
    id: "sundly",
    title: "Sundly",
    section: "projects",
    category: "Crypto",
    role: "👷‍♂️ Maker",
    circa: "2019",
    url: "https://sundly.github.io/",
    images: ["/images/portfolio/sundly.png"],
    icon: "/images/portfolio/icons/Sundly.png",
    description:
      "💛 Encrypted & decentralized personal health records. Built on Blockstack and powered by Blockchain",
    links: {
      github: "https://github.com/Sundly/sundly",
      video: "https://www.youtube.com/watch?v=4T-O8kAqW_Q",
      other: "https://medium.com/sundly/import-apple-health-7c335fcf3546",
    },
    techStack: ["Node.js", "React", "Blockstack"],
  },
  {
    id: "panax",
    title: "Panax.io",
    section: "projects",
    category: "SaaS",
    role: "💻 Software Development",
    url: "http://panax.io/",
    circa: "2015",
    images: ["/images/portfolio/panax.png"],
    icon: "/images/portfolio/icons/Panax.io.png",
    techStack: ["Node.js", "AngularJS", "SQLServer", "XML/XSLT"],
    description:
      "Development tool for quickly bootstraping full-stack applications",
    links: {
      github: "https://github.com/panaxit",
      video: "https://youtu.be/dcenGE9HMZg",
    },
  },
  {
    id: "ember-postgrest-dynamic-ui",
    title: "ember-postgrest-dynamic-ui",
    section: "projects",
    category: "🧪 Experiment",
    role: "💻 Software Development",
    circa: "2016",
    url: "https://github.com/benoror/ember-postgrest-dynamic-ui",
    images: ["/images/portfolio/ember-postgrest-dynamic-ui.png"],
    icon: "/images/portfolio/icons/ember-postgrest-dynamic-ui.png",
    techStack: ["Ember.js", "PostgREST", "PostgreSQL"],
    description: "Dynamic UI powered by PostgREST and Ember Formly",
    links: {
      github: "https://github.com/benoror/ember-postgrest-dynamic-ui",
      video: "https://www.youtube.com/watch?v=BJz3ROHPwKU",
      videos: [
        {
          label: "Serverless web app with Node.js, Ember.js and PaaS services",
          url: "https://www.youtube.com/watch?v=Iy_9nKa9DMU",
        },
      ],
    },
  },
  {
    id: "better-npm-run",
    title: "better-npm-run",
    section: "projects",
    category: "Open Source",
    role: "💻 Software Development",
    circa: "2016",
    url: "https://npmjs.org/package/better-npm-run",
    images: ["/images/portfolio/better-npm-run.png"],
    icon: "/images/portfolio/icons/better-npm-run.png",
    description: "🏃‍♂️ A better NPM scripts runner!",
    links: {
      github: "https://github.com/benoror/better-npm-run",
    },
    techStack: ["Node.js", "npm"],
  },
  {
    id: "laystack",
    title: "Laystack",
    section: "projects",
    category: "🧪 Experiment",
    role: "👷‍♂️ Maker",
    circa: "2020",
    url: "https://benoror.github.io/laystack-landing",
    images: ["/images/portfolio/laystack.png"],
    icon: "/images/portfolio/icons/Laystack.png",
    description: "Docs Templating API for your App",
    techStack: ["Node.js", "React"],
  },
  {
    id: "cotizahoy",
    title: "CotizaHoy",
    section: "projects",
    category: "SaaS",
    role: "👷‍♂️ Technical Co-Founder",
    circa: "2012",
    url: "http://www.cotizahoy.com",
    images: ["/images/portfolio/cotizahoy.png"],
    icon: "/images/portfolio/icons/CotizaHoy.png",
    description: "B2B quotation platform for manufacturing industry",
    links: {
      github: "https://github.com/cotizahoy",
    },
    techStack: ["Ruby on Rails", "JQuery"],
  },
];

export const talksItems: PortfolioItem[] = [
  {
    id: "rotary-crypto",
    title: "Cryptocurrency, Blockchain & Digital Assets",
    section: "talks",
    category: "Talk",
    role: "🎙️ Expositor",
    circa: "2023",
    venue: "Rotary Club",
    url: "https://slides.com/benoror/cryptomonedasrotary",
    links: {
      other: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7097279672626864128/",
    },
    description: "Talk at Rotary Club about the basics of cryptocurrency, blockchain and digital assets",
    images: [
      "/images/portfolio/rotary1.png",
      "/images/portfolio/rotary2.jpg",
      "/images/portfolio/rotary3.jpg",
    ],
    icon: "/images/portfolio/icons/rotary.png",
    techStack: ["Cryptocurrency", "Blockchain", "Digital Assets"],
  },
  {
    id: "quality-vs-cadence",
    title: "Quality vs Cadence in Software Development",
    section: "talks",
    category: "Talk",
    role: "🎙️ Expositor",
    circa: "Jul 2021",
    venue: "Apptegy Show & Tell",
    url: "https://slides.com/benoror/quality-vs-cadence",
    links: {
      video: "https://www.youtube.com/watch?v=4nUC6nChJZU",
      slides: "https://slides.com/benoror/quality-vs-cadence",
    },
    description:
      "Is software quality worth the cost, and do we really have to choose between priorities and quality? Covers what quality means, how to talk about tech debt, and habits that make teams faster and better: planning, first-principles thinking, atomic commits, TDD, peer review, Kaizen, and Lean/Kanban.",
    images: ["/images/portfolio/talks/quality-vs-cadence.webp"],
    imageAlt: "Title slide for Quality vs Cadence in Software Development",
    techStack: ["Software Quality", "Tech Debt", "Lean", "Code Review"],
  },
  {
    id: "rest-apis",
    title: "REST APIs: What They Are and How They Work",
    section: "talks",
    category: "Talk",
    role: "🎙️ Expositor",
    circa: "May 2021",
    venue: "Apptegy Show & Tell",
    url: "https://slides.com/benoror/rest-apis",
    links: {
      video: "https://www.youtube.com/watch?v=Ca2M_X93ou0",
      slides: "https://slides.com/benoror/rest-apis",
    },
    description:
      "A ground-up intro to APIs and Web APIs: protocols, the client-server model, HTTP, REST resources and verbs, and a quick live demo with the browser, Postman or Insomnia, cURL, and code.",
    images: ["/images/portfolio/talks/rest-apis.webp"],
    imageAlt: "Title slide for REST APIs: What they are? How they work?",
    techStack: ["REST", "HTTP", "APIs", "Web"],
  },
  {
    id: "smart-contracts",
    title: "A Brief Intro to Smart Contracts in Blockchains",
    section: "talks",
    category: "Talk",
    role: "🎙️ Expositor",
    circa: "Apr 2021",
    venue: "Apptegy Show & Tell",
    url: "https://slides.com/benoror/blockchains-smart-contracts",
    links: {
      video: "https://www.youtube.com/watch?v=eAJ8aoIgKig",
      slides: "https://slides.com/benoror/blockchains-smart-contracts",
    },
    description:
      "How blockchains work as a shared ledger, smart contracts in Bitcoin Script and the Ethereum Virtual Machine, and real examples: crowdfunding, ERC-20 tokens, DeFi, NFTs, and Stacks.",
    images: ["/images/portfolio/talks/smart-contracts.webp"],
    imageAlt: "Title slide for A Brief Intro to Smart Contracts in Blockchains, with an Ancient Aliens meme",
    techStack: ["Blockchain", "Ethereum", "Smart Contracts", "Bitcoin"],
  },
  {
    id: "alerts-scaling",
    title: "Scaling Critical Alerts: From 30min to 30sec",
    section: "talks",
    category: "Talk",
    role: "🎙️ Expositor",
    circa: "2020",
    venue: "Apptegy",
    url: "https://docs.google.com/presentation/d/1NoKRGYIL5W_yuAcLBjnwaE9pY3SSEKCAftRqam0puPM/edit?usp=sharing",
    description:
      "Re-architecting Apptegy's multi-channel school alerting engine for COVID-era crisis response and 12x+ growth — extracting a Rails Outpost relay (Citadel pattern) with Sidekiq priority queues, provider adapters (Twilio, Sendgrid, push, social), translation/TTS pipelines, and async analytics webhooks. Cut critical SMS delivery from 30+ minutes to ~30 seconds (~60x throughput).",
    images: [
      "/images/portfolio/alerts-scaling-1.png",
      "/images/portfolio/alerts-scaling-2.png",
      "/images/portfolio/alerts-scaling-3.png",
    ],
    icon: "/images/portfolio/icons/alerts-scaling.png",
    techStack: [
      "Ruby on Rails",
      "Sidekiq",
      "Redis",
      "PostgreSQL",
      "Twilio",
      "Sendgrid",
      "Kubernetes",
    ],
  },
  {
    id: "git-etiquette",
    title: "Git Etiquette: Make Your Reviewers Happy",
    section: "talks",
    category: "Talk",
    role: "🎙️ Expositor",
    circa: "Nov 2020",
    venue: "Apptegy Show & Tell",
    url: "https://slides.com/benoror/git-etiquette",
    links: {
      video: "https://www.youtube.com/watch?v=vEFBTVg8yqg",
      slides: "https://slides.com/benoror/git-etiquette",
    },
    description:
      "How to make your reviewers happy and your code better: semantic and atomic commits that tell a story, branch naming, pull request templates, and constructive peer review.",
    images: ["/images/portfolio/talks/git-etiquette.webp"],
    imageAlt: "Title slide for Git Etiquette, over a Gillray cartoon of a shocked dinner party",
    techStack: ["Git", "Code Review", "Pull Requests"],
  },
  {
    id: "git-back-to-the-future",
    title: "Git Back to the Future",
    section: "talks",
    category: "Talk",
    role: "🎙️ Expositor",
    circa: "Oct 2020",
    venue: "Apptegy Show & Tell",
    url: "https://slides.com/benoror/git-back-to-the-future",
    links: {
      video: "https://www.youtube.com/watch?v=pO6iAeyJG9I",
      slides: "https://slides.com/benoror/git-back-to-the-future",
    },
    description:
      "Rewriting history in Git: reset, commit --amend, rebase and interactive rebase, pull --rebase, and reflog to get out of trouble. Golden rule: never push rewritten history to public branches.",
    images: ["/images/portfolio/talks/git-back-to-the-future.webp"],
    imageAlt: "Title slide for Git Back to the Future, over the Back to the Future movie poster",
    techStack: ["Git", "Rebase", "Reflog"],
  },
  {
    id: "git-your-shit-together",
    title: "Intro to Git (a.k.a. Git Your Shit Together)",
    section: "talks",
    category: "Talk",
    role: "🎙️ Expositor",
    circa: "Aug 2020",
    venue: "Apptegy Show & Tell",
    url: "https://slides.com/benoror/git-your-shit-together",
    links: {
      video: "https://www.youtube.com/watch?v=Eb_njELf9sU",
      slides: "https://slides.com/benoror/git-your-shit-together",
    },
    description:
      "An introduction to Git: why version control, centralized vs. distributed, the stages from add to push and pull, branches, and a live demo.",
    images: ["/images/portfolio/talks/git-your-shit-together.webp"],
    imageAlt: "Title slide for Intro to Git (a.k.a. Git Your Shit Together)",
    techStack: ["Git", "Version Control", "GitHub"],
  },
  {
    id: "fiets",
    title: "FIETS Expo",
    section: "talks",
    category: "Talk",
    role: "🎙️ Expositor",
    circa: "2018",
    venue: "FIETS Expo",
    url: "https://docs.google.com/presentation/d/1FXGuXHmGeYZS_PDIT9KlvQVDfr6AhLkifOqBvlaoXw8/edit?usp=sharing",
    links: {
      video: "https://youtu.be/OJasOQlvGYs",
    },
    description: "The impact of the Software evolution in Healthcare - FIETS 2018 (Feria Internacional de Estrategias y Tecnologías para la Salud)",
    icon: "/images/portfolio/icons/fiets.jpg",
    techStack: ["Healthcare", "Technology", "Software"],
    images: [
      "/images/portfolio/fiets1.png",
      "/images/portfolio/fiets2.jpg",
      "/images/portfolio/fiets3.png",
    ],
  },
  {
    id: "blockstack-workshop",
    title: "Workshop: Building Decentralized Apps with Blockstack",
    section: "talks",
    category: "Workshop",
    role: "🎙️ Expositor",
    circa: "Jul 2018",
    venue: "Ecaresoft Hack Week",
    url: "https://docs.google.com/presentation/d/1y3mQibLNdGeQsAWcNJAYusNreznbPwYd0Tk7lnudY94/edit?usp=sharing",
    links: {
      video: "https://www.youtube.com/watch?v=YoYJ6-mudtk",
      slides: "https://docs.google.com/presentation/d/1y3mQibLNdGeQsAWcNJAYusNreznbPwYd0Tk7lnudY94/edit?usp=sharing",
    },
    description:
      "A hands-on workshop on building decentralized apps with Blockstack, part of the Ecaresoft Hack Week workshops. The same stack behind Sundly.",
    images: ["/images/portfolio/talks/blockstack-workshop.jpg"],
    icon: "/images/portfolio/icons/Nimbo.png",
    techStack: ["Blockstack", "Decentralization", "Blockchain"],
  },
  {
    id: "serverless-ember-paas",
    title: "Serverless Web App with Node.js, Ember.js and PaaS Services",
    section: "talks",
    category: "Demo",
    role: "🎙️ Expositor",
    circa: "Sep 2016",
    venue: "Nimbo (Ecaresoft)",
    url: "https://www.youtube.com/watch?v=Iy_9nKa9DMU",
    links: {
      video: "https://www.youtube.com/watch?v=Iy_9nKa9DMU",
    },
    description:
      "A short walkthrough of a serverless CMS and blog built from free PaaS services (Airtable, Hyperdev, Surge.sh) with Ember.js and Node.js, written up on The Backlog by Nimbo-X.",
    images: ["/images/portfolio/talks/serverless-ember-paas.jpg"],
    icon: "/images/portfolio/icons/Nimbo.png",
    techStack: ["Ember.js", "Node.js", "Airtable", "Surge.sh"],
  },
  {
    id: "ember-postgrest-talk",
    title: "Ember PostgREST Dynamic UI",
    section: "talks",
    category: "Talk",
    role: "🎙️ Expositor",
    circa: "Jul 2016",
    venue: "Ecaresoft Hack Week",
    url: "https://www.youtube.com/watch?v=BJz3ROHPwKU",
    links: {
      video: "https://www.youtube.com/watch?v=BJz3ROHPwKU",
    },
    description:
      "My Hack Week project at Ecaresoft: a dynamic UI powered by PostgREST and Ember Formly. See also the ember-postgrest-dynamic-ui project.",
    images: ["/images/portfolio/talks/ember-postgrest-talk.jpg"],
    icon: "/images/portfolio/icons/Nimbo.png",
    techStack: ["Ember.js", "PostgREST", "PostgreSQL"],
  },
];

export const publicationsItems: PortfolioItem[] = [
  {
    id: "pursuit-of-polymathy",
    title: "Pursuit of Polymathy",
    section: "publications",
    category: "Podcast",
    role: "🎙️ Host",
    circa: "2026",
    url: navigationHref(PRODUCTION.podcast),
    images: ["/images/portfolio/pursuit-of-polymathy.jpg"],
    icon: "/images/portfolio/pursuit-of-polymathy.jpg",
    description:
      "An AI-generated podcast where I explore ideas across software, AI, science, and entrepreneurship. Four episodes are available on Spotify, Apple Podcasts, and YouTube.",
    techStack: ["AI", "Podcasting", "Spotify", "Apple Podcasts", "YouTube"],
    links: {
      video: "https://www.youtube.com/playlist?list=PLI5et9ejV-eQ",
      other:
        "https://podcasts.apple.com/us/podcast/pursuit-of-polymathy/id6837809487",
    },
  },
  {
    id: "mba-thesis",
    title: "Balanced Scorecard in SAP BO Design Studio & HANA",
    section: "publications",
    category: "Master Thesis",
    role: "🎓 MBA",
    circa: "2014",
    url: "https://drive.google.com/file/d/0B3AnMIJ-uw0-anRrUW01VEFKWlU/view?usp=sharing",
    images: ["/images/portfolio/mba-thesis.png"],
    icon: "/images/portfolio/icons/mba-thesis.jpeg",
    description: "Design and Implementation of a Balanced Scorecard in SAP BusinessObjects Design Studio and SAP HANA",
    techStack: ["SAP", "HANA", "BO"],
  },
  {
    id: "conthackto-2",
    title: "Linux Assembler II: Shellcodes",
    section: "publications",
    category: "Magazine Article",
    role: "📝 Writer",
    circa: "2005",
    url: "https://github.com/benoror/conthackto/blob/master/contHACKto%20No3%20Ene%202006%20-%20Creaci%C3%B3n%20de%20Shellcodes%20bajo%20Linux.pdf",
    description: "How to create Shellcodes using Sysclls for fun & profit",
    images: ["/images/portfolio/conthackto-2.png"],
    icon: "/images/portfolio/icons/conthackto.jpg",
    techStack: ["Linux", "Assembler"],
  },
  {
    id: "conthackto-1",
    title: "Linux Assembler I: Syscalls",
    section: "publications",
    category: "Magazine Article",
    role: "📝 Writer",
    circa: "2005",
    url: "https://github.com/benoror/conthackto/blob/master/Conthackto_Num1_PDF/8-9%20LINUX.pdf",
    description: "How to use Syscalls under Linux",
    images: ["/images/portfolio/conthackto-1.png"],
    icon: "/images/portfolio/icons/conthackto.jpg",
    techStack: ["Linux", "Assembler"],
  },
];

export const portfolioItems: PortfolioItem[] = [
  ...projectsItems,
  ...publicationsItems,
  ...talksItems,
];
