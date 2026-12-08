/**
 * Projects and intro copy for the home page.
 */

export type ProjectStatus = 'live' | 'wip'
export type ProjectKind = 'product' | 'oss' | 'personal'
export type ProjectSummary = string | readonly string[]

export interface ProjectScreenshot {
  /** Image URL, also used as the fallback when `srcSet` isn't supported. */
  src: string
  srcSet?: string
  /** Intrinsic size, so the drawer reserves space before the image loads. */
  width: number
  height: number
  alt: string
}

export interface Project {
  name: string
  /** URL-safe id; drives the `?p=<slug>` detail deep-link. */
  slug?: string
  domain: string
  url?: string
  /** Text of the `url` link, when "View on GitHub" or "Visit live" doesn't fit. */
  linkLabel?: string
  /** Separate repo link, when the primary `url` isn't already GitHub. */
  repo?: string
  status: ProjectStatus
  kind: ProjectKind
  /** Short one-liner shown on the hex. */
  description: string
  /** One or more paragraphs shown in the detail drawer. */
  summary?: ProjectSummary
  /** Your relationship to the project, e.g. "creator & maintainer". */
  role?: string
  /** Tech tags shown in the detail meta row. */
  stack?: string[]
  /** Square app icon, shown on the cell, in lists, and in the detail drawer. */
  icon?: string
  /** Screenshot shown in the detail drawer. */
  screenshot?: ProjectScreenshot
}

const img = (file: string) => `/img/projects/${file}`

export const siteProject: Project = {
  name: 'nerdstep.com',
  domain: 'nerdstep.com',
  url: 'https://github.com/nerdstep/nerdstep.com',
  status: 'live',
  kind: 'oss',
  description: 'Personal site built on the Cloudflare developer platform',
  summary:
    'My personal corner of the web. The site is open source and built as a TanStack Start application deployed to Cloudflare Workers.',
  role: 'creator',
  stack: ['TypeScript', 'React', 'TanStack Start', 'Cloudflare Workers'],
}

// The featured product cells in the honeycomb flower.
export const projects: Project[] = [
  {
    name: 'mostly.recipes',
    slug: 'mostly-recipes',
    domain: 'mostly.recipes',
    url: 'https://mostly.recipes',
    status: 'live',
    kind: 'product',
    description: 'Private recipe collection, meal planner, and grocery list',
    summary: [
      'Mostly Recipes is a local-first recipe app I built because saving recipes from the web is usually a mess. Paste a recipe link and you get back a clean, searchable copy in your own private collection, with the ads, pop-ups, and life stories left behind.',
      'Recipes can come in from almost anywhere. You can clip them with the Recipe Clipper for Chrome, have ChatGPT or Claude save one straight from a conversation, or type one in by hand. Chef AI can transcribe a photographed recipe card and turn pasted text or a social post into a structured recipe.',
      "From there it's built for actually cooking, with a focused Cook Mode and timers, serving scaling and unit conversion, a weekly meal planner, and a Grocery List organized by aisle that combines ingredients across recipes. Everything is stored on your device first and keeps working offline.",
    ],
    role: 'creator',
    stack: ['TypeScript', 'React', 'TanStack', 'Cloudflare Workers/D1/R2/KV'],
    icon: img('mostly-recipes.svg'),
    screenshot: {
      src: img('mostly-recipes-800.webp'),
      srcSet: `${img('mostly-recipes-800.webp')} 800w, ${img('mostly-recipes-1600.webp')} 1600w`,
      width: 1600,
      height: 1000,
      alt: 'The Mostly Recipes library, a grid of saved dessert recipes with photos, ratings, and cook times',
    },
  },
  {
    name: 'mostly.page',
    slug: 'mostly-page',
    domain: 'mostly.page',
    url: 'https://mostly.page',
    status: 'live',
    kind: 'product',
    description: 'Customizable local-first start page',
    summary: [
      'Mostly Page is a customizable start page that brings together everything you care about in one simple dashboard.',
      'Like the rest of the mostly.* family, it is local-first, so your page lives on your device and is yours to arrange.',
    ],
    role: 'creator',
    stack: ['TypeScript', 'React', 'TanStack', 'Cloudflare Workers/D1/R2/KV'],
    icon: img('mostly-page.svg'),
    screenshot: {
      src: img('mostly-page-800.webp'),
      srcSet: `${img('mostly-page-800.webp')} 800w, ${img('mostly-page-1200.webp')} 1200w`,
      width: 1200,
      height: 900,
      alt: 'A Mostly Page dashboard on a tablet, with news feeds, weather, world clocks, a timer, and a to-do list',
    },
  },
  {
    name: 'mostly.garden',
    slug: 'mostly-garden',
    domain: 'mostly.garden',
    url: 'https://mostly.garden',
    status: 'live',
    kind: 'product',
    description: 'Vegetable garden planner',
    summary: [
      'Mostly Garden is a vegetable garden planner that shows what fits before you plant. You lay out your beds at their real size and place each crop at the spacing it needs, with crowding marked as you go.',
      'It covers 60 crops and over 3,400 varieties, shows which neighbors help or hurt each plant along with the evidence behind each claim, and previews your beds as a pixel-art garden drawn to scale, from seedlings to maturity.',
      'Like the rest of the mostly.* family, it is local-first, so your first garden is saved right in the browser with no account needed.',
    ],
    role: 'creator',
    stack: ['TypeScript', 'React', 'TanStack', 'Cloudflare Workers/D1/R2/KV'],
    icon: img('mostly-garden.svg'),
  },
]

export interface ProjectGroup {
  title: string
  projects: Project[]
}

// Listed by the honeycomb's "other projects" cell, in groups; each expands in place in its drawer.
export const otherProjectGroups: ProjectGroup[] = [
  {
    title: 'Desktop apps',
    projects: [
      {
        name: 'ROCI',
        slug: 'roci',
        domain: 'apps.nerdstep.com/roci',
        url: 'https://apps.nerdstep.com/roci',
        linkLabel: 'Download',
        repo: 'https://github.com/nerdstep/roci',
        status: 'live',
        kind: 'oss',
        description: 'Find out why your Windows PC feels slow',
        summary: [
          'When your PC stutters, press “It’s lagging now” and ROCI records what it’s doing for a minute, then names the likely cause or tells you nothing stood out.',
          'It also catches what’s easy to miss, like a monitor that dropped to 60 Hz, an app that has kept a CPU core busy for hours, or a driver that changed just before the trouble began. It never closes an app or changes a setting on its own.',
        ],
        role: 'creator',
        stack: ['Rust', 'Tauri', 'TypeScript', 'React'],
        icon: img('roci.svg'),
        screenshot: {
          src: img('roci-960.webp'),
          srcSet: `${img('roci-960.webp')} 960w, ${img('roci-1920.webp')} 1920w`,
          width: 1920,
          height: 1200,
          alt: 'ROCI’s Monitor page, with gauges for the CPU, GPU, memory, disk and network, and a table of the busiest apps',
        },
      },
      {
        name: 'Tightbeam',
        slug: 'tightbeam',
        domain: 'apps.nerdstep.com/tightbeam',
        url: 'https://apps.nerdstep.com/tightbeam',
        linkLabel: 'Download',
        repo: 'https://github.com/nerdstep/tightbeam',
        status: 'live',
        kind: 'oss',
        description: 'Private chat for two people on the same network',
        summary: [
          'Two computers at home or at the office find each other, pair once, and talk directly over an encrypted connection. Messages, pictures and files go straight from one to the other, and each side keeps its own history.',
          'There’s no account and no company in the middle, and messages never leave your network. It runs on Windows and macOS.',
        ],
        role: 'creator',
        stack: ['Rust', 'Tauri', 'TypeScript', 'React'],
        icon: img('tightbeam.svg'),
        screenshot: {
          src: img('tightbeam-800.webp'),
          srcSet: `${img('tightbeam-800.webp')} 800w, ${img('tightbeam-1600.webp')} 1600w`,
          width: 1600,
          height: 1280,
          alt: 'Tightbeam on a Windows PC and on a Mac, with the same conversation about a hike in both windows and a beam of light between them',
        },
      },
      {
        name: 'Tycho',
        slug: 'tycho',
        domain: 'apps.nerdstep.com/tycho',
        url: 'https://apps.nerdstep.com/tycho',
        linkLabel: 'Download',
        repo: 'https://github.com/nerdstep/tycho',
        status: 'live',
        kind: 'oss',
        description: 'A music player that brings back the albums you forgot you own',
        summary: [
          'Point it at the folders your music is in. Every track starts as an uncharted star. Play it and it’s charted, neglect it and it slowly fades.',
          'Once a day Tycho offers one forgotten album and tells you why it’s worth another listen. Your library and listening history stay on your computer. It runs on Windows and macOS.',
        ],
        role: 'creator',
        stack: ['Rust', 'Tauri', 'TypeScript', 'React'],
        icon: img('tycho.svg'),
        screenshot: {
          src: img('tycho-960.webp'),
          srcSet: `${img('tycho-960.webp')} 960w, ${img('tycho-1920.webp')} 1920w`,
          width: 1920,
          height: 1200,
          alt: 'Tycho’s star field, a music collection drawn as a galaxy, with one album marked as today’s signal',
        },
      },
      {
        name: 'Manifesto',
        slug: 'manifesto',
        domain: 'github.com/nerdstep/manifesto',
        url: 'https://apps.nerdstep.com/manifesto',
        linkLabel: 'Download',
        repo: 'https://github.com/nerdstep/manifesto',
        status: 'live',
        kind: 'oss',
        description: 'Drop an SVG, get every icon asset a website needs',
        summary: [
          'Manifesto is a Windows desktop app for generating website icons. Drop in an SVG and it creates the favicons, touch and maskable icons, a web app manifest, and the <head> tags to paste into your site.',
          "It handles each platform's easy-to-miss quirks, and its previews use the same bytes written to disk, so what you see is what ships.",
        ],
        role: 'creator',
        stack: ['TypeScript', 'Bun', 'Electrobun', 'Preact'],
        icon: img('manifesto.svg'),
        screenshot: {
          src: img('manifesto-800.webp'),
          srcSet: `${img('manifesto-800.webp')} 800w, ${img('manifesto-1280.webp')} 1280w`,
          width: 1280,
          height: 880,
          alt: 'The Manifesto desktop app processing logo.svg, with its build pipeline and icon previews in context',
        },
      },
    ],
  },
  {
    title: 'A game',
    projects: [
      {
        name: 'Crumblins',
        slug: 'crumblins',
        domain: 'crumblins.com',
        url: 'https://crumblins.com',
        linkLabel: 'Play',
        status: 'live',
        kind: 'personal',
        description: 'A puzzle game about saving small, oblivious creatures',
        summary: [
          'Crumblins is a puzzle game for the browser. A stream of small creatures walks blindly through a level full of drops, water and traps, and you save as many as you can by giving individual ones jobs like digging, blasting, blocking and building stairs.',
          'The creatures are built from voxels, so when one doesn’t make it, it comes apart in cubes. There’s a hand-made campaign, a daily level everyone plays, and leaderboards where the server replays every run to check its score.',
          'It plays on a computer, or on a phone turned sideways.',
        ],
        role: 'creator',
        stack: ['TypeScript', 'Preact', 'three.js', 'Web Audio', 'Cloudflare Workers/D1'],
        icon: img('crumblins.svg'),
        screenshot: {
          src: img('crumblins-800.webp'),
          srcSet: `${img('crumblins-800.webp')} 800w, ${img('crumblins-1600.webp')} 1600w`,
          width: 1600,
          height: 800,
          alt: 'The Crumblins title screen, with voxel creatures walking along grassy ledges at dusk above Play, Levels and Leaderboards buttons',
        },
      },
    ],
  },
  {
    title: 'Libraries and tools',
    projects: [
      {
        name: 'recipe-scrapers',
        slug: 'recipe-scrapers',
        domain: 'github.com/recipe-scrapers/recipe-scrapers',
        url: 'https://github.com/recipe-scrapers/recipe-scrapers',
        status: 'live',
        kind: 'oss',
        description: 'Structured recipe extraction for TypeScript',
        summary: [
          'Recipe Scrapers is an open-source TypeScript library for extracting and validating structured recipe data from HTML.',
          "It's a spiritual port of the Python recipe-scrapers package, rebuilt around TypeScript, modern JavaScript tooling, and a strongly typed API.",
          'I built it to power the import pipeline for mostly.recipes, while keeping it useful as a standalone package for other projects.',
        ],
        role: 'creator / maintainer',
        stack: ['Bun', 'TypeScript'],
        icon: img('recipe-scrapers.svg'),
      },
      {
        name: 'startune',
        slug: 'startune',
        domain: 'github.com/nerdstep/startune',
        url: 'https://github.com/nerdstep/startune',
        status: 'live',
        kind: 'oss',
        description: 'Organize, prune, and rediscover your GitHub stars',
        summary: [
          "StarTune sorts your GitHub stars into GitHub Lists, clears out the dead ones, shows what's taking off, finds the gems you forgot about, and tracks how your own repos are doing.",
          'It runs entirely on your own Cloudflare account as a single Worker, with D1 for storage, Workers AI for list and cruft suggestions, and a daily cron for trending data.',
        ],
        role: 'creator',
        stack: ['TypeScript', 'React', 'Hono', 'Cloudflare Workers/D1', 'Workers AI'],
        icon: img('startune.svg'),
        screenshot: {
          src: img('startune-800.webp'),
          srcSet: `${img('startune-800.webp')} 800w, ${img('startune-1600.webp')} 1600w`,
          width: 1600,
          height: 1000,
          alt: 'The StarTune overview, with every star plotted in a 3D field beside health-by-class readouts',
        },
      },
      {
        name: 'ismjs',
        slug: 'ismjs',
        domain: 'github.com/ismjs/ismjs',
        url: 'https://github.com/ismjs/ismjs',
        status: 'live',
        kind: 'oss',
        description: 'TypeScript codec for U.S. Government security markings',
        summary: [
          'ismjs is a dependency-free TypeScript codec for Information Security Markings (ISM), the Banner Lines and Portion Marks used to label classified and controlled information in U.S. government systems.',
          'It parses, formats, canonicalizes, and validates classic IC, CUI, and Commingled Markings, and ships as ESM, CommonJS, and a self-contained file for air-gapped networks.',
        ],
        role: 'creator',
        stack: ['TypeScript'],
        icon: img('ismjs.svg'),
      },
    ],
  },
]

export const otherProjects: Project[] = otherProjectGroups.flatMap((group) => group.projects)

export const intro = {
  name: 'Justin Williams',
  role: 'Software Engineer',
  location: 'SF Bay Area, CA',
}
