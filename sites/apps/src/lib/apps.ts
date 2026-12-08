// The apps on the page. Adding one is adding an entry here, its icon and screenshot in
// `public/img/apps/`, and nothing else: the page, the download links and the version lookup
// all read this list.

export type System = 'windows' | 'macos'

export const SYSTEMS: Record<System, { name: string; needs: string }> = {
  windows: { name: 'Windows', needs: 'Windows 10 or 11, 64-bit' },
  macos: { name: 'macOS', needs: 'macOS 15.3 or later, on Apple silicon' },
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
  /** A picture for its single windows to sit on, in place of the plain desktop. */
  backdrop?: Pick<Screen, 'base' | 'widths'>
  /** What its widget on the desktop shows, if it has one. Its screenshot is the screen `widget`. */
  widget?: string
  /** What it needs on a system, where that differs from `SYSTEMS`. */
  needs?: Partial<Record<System, string>>
  /** What to do with the download, when it isn't an installer to run as it is. */
  afterDownload?: string
  /** When it goes online, as the answer to "When does it go online?". */
  online: string
  /** Where its README says so, if it does. */
  privacy?: string
  /** The license its source is under, as GitHub names it. */
  license: string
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
    line: 'Find out why your Windows PC feels slow.',
    about:
      'When your PC stutters, press “It’s lagging now” and ROCI records what it’s doing for a minute, then names the likely cause or tells you nothing stood out. It also catches what’s easy to miss: a monitor that dropped to 60 Hz, an app that has kept a CPU core busy for hours, a driver that changed just before the trouble began.',
    facts: [
      'Never closes an app or changes a setting on its own',
      'Runs without administrator rights',
      'Makes a report you can send to whoever helps with your PC',
    ],
    icon: '/img/apps/roci.svg',
    screens: [
      {
        id: 'monitor',
        name: 'Monitor',
        caption:
          'How busy the CPU, GPU, memory, disk and network are, and which apps are keeping them busy.',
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
          'Thirty days of Windows updates, new drivers, installs, crashes and ROCI’s own alerts, in order. When something got slower, look at what arrived just before.',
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
          'Everything that starts when you sign in, and what each one has cost in CPU time and memory since.',
        base: '/img/apps/roci-startup',
        widths: [960, 1920],
        width: 1920,
        height: 1200,
        alt: 'ROCI’s Startup page: six apps that start at sign-in, the costliest first, and two that are turned off',
      },
      {
        id: 'widget',
        name: 'Desktop widget',
        caption:
          'A small widget in a corner of your desktop, behind your windows, with the load of the CPU, GPU and memory. It’s off until you turn it on in Settings.',
        base: '/img/apps/roci-widget',
        widths: [960, 1920],
        width: 1920,
        height: 1200,
        alt: 'ROCI’s widget in the corner of a desktop: bars for the CPU at 35%, the GPU at 22%, memory at 60% and video memory at 28%',
      },
    ],
    widget: 'How busy the CPU, GPU and memory are.',
    online:
      'To check GitHub for a new version, and to open a web search when you click one on its Startup page.',
    privacy: 'https://github.com/nerdstep/roci#privacy',
    license: 'MIT',
    repo: 'nerdstep/roci',
    versionFile: 'latest.json',
    installers: { windows: 'ROCI_{version}_x64-setup.exe' },
  },
  {
    slug: 'tightbeam',
    name: 'Tightbeam',
    question: 'Can two of us chat privately at home?',
    line: 'Private chat for two people on the same network.',
    about:
      'Two computers at home or at the office find each other, pair once, and talk directly over an encrypted connection. Messages, pictures and files go straight from one to the other, and each side keeps its own history.',
    facts: [
      'No account, and no company in the middle',
      'Messages never leave your network',
      'Sends files up to 1 GB straight across',
    ],
    icon: '/img/apps/tightbeam.svg',
    screens: [
      {
        id: 'two',
        name: 'Two computers',
        caption: 'The same conversation on a Windows PC and on a Mac.',
        base: '/img/apps/tightbeam',
        widths: [800, 1600],
        width: 1600,
        height: 1280,
        alt: 'Tightbeam on a Windows PC and on a Mac, with the same conversation about a hike in both windows and a beam of light between them',
      },
      {
        id: 'chat',
        name: 'A conversation',
        caption:
          'Replies, reactions, edits and pictures. A receipt shows when the other person has seen a message.',
        base: '/img/apps/tightbeam-chat',
        widths: [440, 880],
        width: 880,
        height: 1232,
        alt: 'A Tightbeam conversation between Alex and Sam about a hike, with a quoted reply, an edited message, a reaction and a picture',
      },
      {
        id: 'pairing',
        name: 'Pairing',
        caption: 'The apps find each other on your network, and you pair them once.',
        base: '/img/apps/tightbeam-pairing',
        widths: [440, 880],
        width: 880,
        height: 1232,
        alt: 'Tightbeam’s Pair screen, listing two people nearby on the network, each with a Pair button',
      },
      {
        id: 'light',
        name: 'In light',
        caption: 'Follows your computer’s light or dark setting, or stays on the one you pick.',
        base: '/img/apps/tightbeam-light',
        widths: [440, 880],
        width: 880,
        height: 1232,
        alt: 'The same Tightbeam conversation in the light theme',
      },
      {
        id: 'widget',
        name: 'Desktop widget',
        caption:
          'On Windows, a small widget on your desktop shows who’s there and how many messages are waiting. It never shows what a message says.',
        base: '/img/apps/tightbeam-widget',
        widths: [800, 1600],
        width: 1600,
        height: 1280,
        alt: 'Tightbeam’s widget in the corner of a desktop: Sam, connected, with 2 messages waiting',
      },
    ],
    widget: 'Who’s there and how many messages are waiting. Never what a message says.',
    // The sky of its first screenshot, without the windows.
    backdrop: { base: '/img/apps/tightbeam-sky', widths: [800, 1600] },
    online:
      'To check GitHub for a new version. Messages and files travel only between the two computers, on your own network.',
    privacy: 'https://github.com/nerdstep/tightbeam#privacy',
    license: 'MIT',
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
    question: 'What have I forgotten in my music collection?',
    line: 'A music player that brings back the albums you forgot you own.',
    about:
      'Point it at the folders your music is in. Every track starts as an uncharted star: play it and it’s charted, neglect it and it slowly fades. Once a day Tycho offers one forgotten album and tells you why it’s worth another listen.',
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
          'Your whole collection as a sky. What you’ve heard lately shines in the middle, and what you’ve forgotten drifts to the rim.',
        base: '/img/apps/tycho',
        widths: [960, 1920],
        width: 1920,
        height: 1200,
        alt: 'Tycho’s star field: a music collection drawn as a galaxy, with one album marked as today’s signal and Daft Punk’s Random Access Memories playing',
      },
      {
        id: 'albums',
        name: 'Albums',
        caption:
          'Every album you own, and beside them today’s signal: one forgotten album, and the reason to play it.',
        base: '/img/apps/tycho-albums',
        widths: [960, 1920],
        width: 1920,
        height: 1200,
        alt: 'Tycho’s album grid, with today’s signal offering Black Holes & Revelations by Muse',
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
        alt: 'Tycho’s page for Pink Floyd’s Dark Side of the Moon, its tracks listed with a star for each and when it was last heard',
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
        alt: 'Tycho’s Tidy up, asking when Amy Winehouse’s Back to Black came out and suggesting 2006, found at MusicBrainz',
      },
      {
        id: 'widget',
        name: 'Desktop widget',
        caption:
          'On Windows, a small widget on your desktop shows what’s playing, behind your windows. Pause, skip, or scroll over it to change the volume.',
        base: '/img/apps/tycho-widget',
        widths: [960, 1920],
        width: 1920,
        height: 1200,
        alt: 'Tycho’s widget in the corner of a desktop: Get Lucky by Daft Punk, 2:14 into 6:09, with buttons for back, pause and next',
      },
    ],
    widget: 'What’s playing, with pause and skip.',
    online:
      'To check GitHub for a new version, and to look up an album by its name once you’ve said it may.',
    privacy: 'https://github.com/nerdstep/tycho#privacy',
    license: 'MIT',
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
        caption: 'Every icon, shown at the size its platform will use it.',
        base: '/img/apps/manifesto',
        widths: [800, 1280],
        width: 1280,
        height: 800,
        alt: 'Manifesto processing a logo, with its list of generated files and previews of each icon in place',
      },
    ],
    needs: { windows: 'Windows, 64-bit' },
    afterDownload: 'It’s a zip. Extract all of it, then run Manifesto-Setup.exe.',
    online: 'Never.',
    license: 'MIT',
    repo: 'nerdstep/manifesto',
    versionFile: 'stable-win-x64-update.json',
    installers: { windows: 'win-x64-Manifesto-Setup.zip' },
  },
]

/** The app the front page opens on: the first on the shelf that runs on the visitor's system. */
export function leadFor(on: System | 'phone' | null): App {
  const lead = on === 'windows' || on === 'macos' ? APPS.find((app) => app.installers[on]) : null
  return lead ?? APPS[0]
}

export function findApp(slug: string): App | undefined {
  return APPS.find((app) => app.slug === slug)
}

/** The screen a link names, or the app's first when it names none it has. */
export function screenOf(app: App, id: string | undefined): Screen {
  return app.screens.find((screen) => screen.id === id) ?? app.screens[0]
}

/** The `srcset` for a screen's picture. */
export function sourcesOf(screen: Pick<Screen, 'base' | 'widths'>): string {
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
  // Its own names only: `in` would also say yes to `toString` and the rest every object has.
  return Object.hasOwn(SYSTEMS, value)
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

/** Reads a repo's star count out of GitHub's answer about it. `null` if it isn't there. */
export function starsIn(text: string): number | null {
  let repo: unknown
  try {
    repo = JSON.parse(text)
  } catch {
    return null
  }
  if (typeof repo !== 'object' || repo === null || !('stargazers_count' in repo)) return null
  const { stargazers_count: stars } = repo
  return typeof stars === 'number' && Number.isInteger(stars) && stars >= 0 ? stars : null
}

/** A count as a button has room for it: 950, 1.2K, 34K. */
export function compact(count: number): string {
  return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(
    count,
  )
}
