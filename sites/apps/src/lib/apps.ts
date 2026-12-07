// The apps on the page. Adding one is adding an entry here, its icon and screenshot in
// `public/img/apps/`, and nothing else: the page, the download links and the version lookup
// all read this list.

export type System = 'windows' | 'macos'

export const SYSTEMS: Record<System, { name: string; needs: string }> = {
  windows: { name: 'Windows', needs: 'Windows 10 or 11, 64-bit' },
  macos: { name: 'macOS', needs: 'macOS 15.3 or later, on a Mac with Apple silicon (M1 or later)' },
}

/** One screenshot of an app: a key screen. */
export interface Screen {
  /** Names it in a link: `/tycho?screen=albums`. */
  id: string
  /** What the strip under the stage calls it. */
  name: string
  /** One line about what it shows, read under the picture. */
  caption: string
  /** Path without the width and extension: `-<width>.webp` is added. */
  base: string
  /** The widths it comes in, in pixels, smallest first. */
  widths: number[]
  /** Its size in pixels at the largest width. */
  width: number
  height: number
  alt: string
}

export interface App {
  slug: string
  name: string
  /** What someone wants when this app is the answer, in their words. */
  question: string
  /** One sentence: what it is. */
  line: string
  /** Two or three sentences: what it does, as its README says it. */
  about: string
  /** Short facts its README backs up. */
  facts: string[]
  icon: string
  /** Its screenshots. The first is the one the stage opens on. */
  screens: Screen[]
  /** What it needs on a system, where that differs from `SYSTEMS`. */
  needs?: Partial<Record<System, string>>
  /** What to do with the download, when it isn't an installer to run as it is. */
  afterDownload?: string
  /** Where its README says when it goes online, if it does. */
  privacy?: string
  /** `owner/name` on GitHub, where its releases are. */
  repo: string
  /** A file in each release that says which version it is. */
  versionFile: string
  /**
   * The installer for each system the app runs on, as its file name in a release. A name
   * with `{version}` needs the version looked up first; one without it has a link that
   * never changes.
   */
  installers: Partial<Record<System, string>>
}

export const APPS: App[] = [
  {
    slug: 'roci',
    name: 'ROCI',
    question: 'Why does my PC feel slow?',
    line: 'A small app that finds out why your Windows PC feels slow.',
    about:
      'Press “It’s lagging now” and ROCI records your PC for a minute, then names the likely cause, or says that nothing stood out. It also notices what’s easy to miss: a monitor that dropped to 60 Hz, an app that has kept a CPU core busy for hours, a driver that changed just before the trouble started.',
    facts: [
      'Never closes an app or changes a Windows setting by itself',
      'Needs no admin rights',
      'Can make a report for whoever helps with your PC',
    ],
    icon: '/img/apps/roci.svg',
    screens: [
      {
        id: 'monitor',
        name: 'Monitor',
        caption:
          'How busy the CPU, GPU, memory, disk and network are, and the apps that use them most.',
        base: '/img/apps/roci-monitor',
        widths: [960, 1920],
        width: 1920,
        height: 1200,
        alt: 'ROCI’s Monitor page: gauges for the CPU, GPU, memory, disk and network, and a table of the busiest apps',
      },
      {
        id: 'changed',
        name: 'What changed',
        caption:
          'The last 30 days of Windows updates, drivers, programs, crashes and ROCI’s own alerts. If something got slower, look at what came just before it.',
        base: '/img/apps/roci-changed',
        widths: [960, 1920],
        width: 1920,
        height: 1200,
        alt: 'ROCI’s What changed page: a list by date of updates, a new graphics driver, crashes and two alerts',
      },
      {
        id: 'startup',
        name: 'Startup',
        caption:
          'What starts when you sign in, with the CPU time and memory each app has used since.',
        base: '/img/apps/roci-startup',
        widths: [960, 1920],
        width: 1920,
        height: 1200,
        alt: 'ROCI’s Startup page: six apps that start at sign-in, the costliest first, and two that are turned off',
      },
    ],
    privacy: 'https://github.com/nerdstep/roci#privacy',
    repo: 'nerdstep/roci',
    versionFile: 'latest.json',
    installers: { windows: 'ROCI_{version}_x64-setup.exe' },
  },
  {
    slug: 'tightbeam',
    name: 'Tightbeam',
    question: 'Can two of us chat privately at home?',
    line: 'Private chat between two people on the same network.',
    about:
      'Two computers at home or in the office find each other, pair once, and talk directly over an encrypted connection. Messages, pictures and files go straight from one to the other, and each side keeps its own history.',
    facts: [
      'No server and no account',
      'Messages never leave your network',
      'Files up to 1 GB, sent straight across',
    ],
    icon: '/img/apps/tightbeam.svg',
    screens: [
      {
        id: 'two',
        name: 'Two computers',
        caption: 'The same conversation on a Windows PC and on a Mac.',
        base: '/img/apps/tightbeam',
        widths: [960, 1920],
        width: 1920,
        height: 1200,
        alt: 'Tightbeam on Windows and on macOS, two people in the same conversation',
      },
      {
        id: 'chat',
        name: 'A conversation',
        caption:
          'Replies, reactions, edits and pictures, with a receipt once the other person has seen a message.',
        base: '/img/apps/tightbeam-chat',
        widths: [560, 1120],
        width: 1120,
        height: 1600,
        alt: 'A Tightbeam conversation between Alex and Sam about a hike, with a quoted reply, an edited message, a reaction and a picture',
      },
      {
        id: 'pairing',
        name: 'Pairing',
        caption: 'The two apps find each other on your network. You pair once.',
        base: '/img/apps/tightbeam-pairing',
        widths: [560, 1120],
        width: 1120,
        height: 1600,
        alt: 'Tightbeam’s Pair screen, listing two people nearby on the network, each with a Pair button',
      },
      {
        id: 'light',
        name: 'In light',
        caption: 'Light or dark as your computer is, or always one of them.',
        base: '/img/apps/tightbeam-light',
        widths: [560, 1120],
        width: 1120,
        height: 1600,
        alt: 'The same Tightbeam conversation in the light theme',
      },
    ],
    privacy: 'https://github.com/nerdstep/tightbeam#how-it-works',
    repo: 'nerdstep/tightbeam',
    versionFile: 'latest.json',
    installers: {
      windows: 'Tightbeam_{version}_x64-setup.exe',
      macos: 'Tightbeam_{version}_aarch64.dmg',
    },
  },
  {
    slug: 'tycho',
    name: 'Tycho',
    question: 'What’s in my music collection that I’ve forgotten?',
    line: 'A music player for rediscovering a collection you already own.',
    about:
      'Give it the folders your music is in. Every track starts as an uncharted star; playing it charts it, and the ones you neglect slowly fade. Once a day it offers one forgotten album and says why it’s worth another listen.',
    facts: [
      'Your library and listening history stay on your computer',
      'Plays MP3, AAC, FLAC and Ogg Vorbis',
      'No streaks, scores or reminders',
    ],
    icon: '/img/apps/tycho.svg',
    screens: [
      {
        id: 'stars',
        name: 'Star field',
        caption:
          'Your whole collection as a sky: the oldest music in the middle, the newest at the rim.',
        base: '/img/apps/tycho',
        widths: [960, 1920],
        width: 1920,
        height: 1200,
        alt: 'Tycho’s star field: a music collection drawn as a galaxy, with one album marked as today’s signal and a track playing',
      },
      {
        id: 'albums',
        name: 'Albums',
        caption: 'Every album, with today’s signal beside it: one forgotten album a day, and why.',
        base: '/img/apps/tycho-albums',
        widths: [960, 1920],
        width: 1920,
        height: 1200,
        alt: 'Tycho’s album grid, with today’s signal offering Tago Mago by Can',
      },
      {
        id: 'album',
        name: 'An album',
        caption:
          'Each track is a star: bright when you’ve heard it lately, fading when you haven’t.',
        base: '/img/apps/tycho-album',
        widths: [960, 1920],
        width: 1920,
        height: 1200,
        alt: 'Tycho’s page for one album, its tracks listed with a star for each and when it was last heard',
      },
      {
        id: 'tidy',
        name: 'Tidy up',
        caption:
          'Finds what’s missing or misspelled in your tags and asks one question at a time. Nothing in a file changes until you say so.',
        base: '/img/apps/tycho-tidy',
        widths: [960, 1920],
        width: 1920,
        height: 1200,
        alt: 'Tycho’s Tidy up, asking when an album came out and suggesting a year found at MusicBrainz',
      },
    ],
    privacy: 'https://github.com/nerdstep/tycho#privacy',
    repo: 'nerdstep/tycho',
    versionFile: 'latest.json',
    installers: {
      windows: 'Tycho_{version}_x64-setup.exe',
      macos: 'Tycho_{version}_aarch64.dmg',
    },
  },
  {
    slug: 'manifesto',
    name: 'Manifesto',
    question: 'Which icon files does my website need?',
    line: 'Drop in an SVG and get every icon file a website needs.',
    about:
      'Manifesto makes the favicons, the touch and maskable icons, a web app manifest and the tags to paste into your page. It previews each icon at the size its platform uses, so what you see is what your site gets.',
    facts: [
      'Seven icon files, a manifest and four tags from one SVG',
      'Handles what iOS and Android each expect',
      'Never reads or changes your HTML',
    ],
    icon: '/img/apps/manifesto.svg',
    screens: [
      {
        id: 'icons',
        name: 'Icons',
        caption: 'Each icon previewed at the size its platform uses.',
        base: '/img/apps/manifesto',
        widths: [800, 1280],
        width: 1280,
        height: 800,
        alt: 'Manifesto processing a logo, with its list of generated files and previews of each icon in place',
      },
    ],
    needs: { windows: 'Windows, 64-bit' },
    afterDownload: 'The download is a zip. Extract all of it, then run Manifesto-Setup.exe.',
    repo: 'nerdstep/manifesto',
    versionFile: 'stable-win-x64-update.json',
    installers: { windows: 'win-x64-Manifesto-Setup.zip' },
  },
]

export function findApp(slug: string): App | undefined {
  return APPS.find((app) => app.slug === slug)
}

/** The screen a link names, or the app's first when it names none it has. */
export function screenOf(app: App, id: string | undefined): Screen {
  return app.screens.find((screen) => screen.id === id) ?? app.screens[0]
}

/** The `srcset` for a screen's picture. */
export function sourcesOf(screen: Screen): string {
  return screen.widths.map((width) => `${screen.base}-${width}.webp ${width}w`).join(', ')
}

/** What the visitor is on, as far as their browser says: a system an app can run on, a phone
 * or tablet, or `null` for anything else. */
export function visitorFrom(userAgent: string | undefined): System | 'phone' | null {
  if (!userAgent) return null
  if (/Android|iPhone|iPad|iPod/.test(userAgent)) return 'phone'
  if (/Windows/.test(userAgent)) return 'windows'
  if (/Macintosh|Mac OS X/.test(userAgent)) return 'macos'
  return null
}

export function isSystem(value: string): value is System {
  return value in SYSTEMS
}

/** The systems an app runs on, in the order the page shows them. */
export function systemsOf(app: App): System[] {
  const order: System[] = ['windows', 'macos']
  return order.filter((system) => app.installers[system])
}

/** What an app needs on a system, in words. */
export function needsOf(app: App, system: System): string {
  return app.needs?.[system] ?? SYSTEMS[system].needs
}

/** The page on GitHub that always has the newest release. */
export function releasesPage(app: App): string {
  return `https://github.com/${app.repo}/releases/latest`
}

/**
 * Where to download an app's installer for a system. Without a version, an installer whose
 * name carries one can't be named, so the answer is the releases page. `null` when the app
 * doesn't run on that system.
 */
export function installerUrl(app: App, system: System, version: string | null): string | null {
  const file = app.installers[system]
  if (!file) return null
  if (!file.includes('{version}')) {
    return `https://github.com/${app.repo}/releases/latest/download/${file}`
  }
  if (!version) return releasesPage(app)
  return `https://github.com/${app.repo}/releases/download/v${version}/${file.replace('{version}', version)}`
}

/** Reads the version out of a release's version file. `null` if it isn't one we can trust. */
export function versionIn(text: string): string | null {
  let file: unknown
  try {
    file = JSON.parse(text)
  } catch {
    return null
  }
  if (typeof file !== 'object' || file === null || !('version' in file)) return null
  const { version } = file
  // It goes into a URL, so it has to look like a version and nothing else.
  return typeof version === 'string' && /^\d+\.\d+\.\d+(?:-[\w.]+)?$/.test(version) ? version : null
}
