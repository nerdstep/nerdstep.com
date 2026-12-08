import { cn } from '@nerdstep/medina/lib/utils'
import { buttonVariants } from '@nerdstep/medina/ui/button'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Check, Download, Send, Star } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useState, useSyncExternalStore } from 'react'

import {
  type App,
  APPS,
  compact,
  needsOf,
  releasesPage,
  type Screen,
  sourcesOf,
  type System,
  SYSTEMS,
  systemsOf,
} from '@/lib/apps'
import { SETTLE } from '@/lib/motion'
import { listed } from '@/lib/site'
import type { Visit } from '@/lib/visit'

import { firstRunFor, LINK, Numbered, NumberedStep, showFirstRun, SOON } from './install-help'

/** The chosen app at full size: its screens on the left, what it is and its downloads beside them. */
export function Stage({ app, screen, visit }: { app: App; screen: Screen; visit: Visit }) {
  useWarmPictures(app)
  return (
    <section
      aria-labelledby="app-name"
      className="dark rounded-b-2xl border bg-card text-card-foreground"
    >
      {/* Said aloud when the app or the screen changes, since the stage changes in place. */}
      <p aria-live="polite" className="sr-only">
        {app.name}, {screen.name.toLowerCase()}.
      </p>
      {/* On a phone the app's name and line come first, so a visitor knows what they're looking
          at before the pictures. From a laptop up they head the words beside the pictures. */}
      <div className="grid gap-x-10 gap-y-6 p-4 [grid-template-areas:'intro'_'shot'_'words'] sm:p-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:grid-rows-[auto_1fr] lg:gap-y-0 lg:[grid-template-areas:'shot_intro'_'shot_words'] xl:grid-cols-[minmax(0,1fr)_25rem]">
        <Intro app={app} />
        {/* On a phone the strip comes first, so it stays put under the thumb while pictures of
            different heights change below it. */}
        <figure className="flex min-w-0 flex-col [grid-area:shot]">
          <Picture
            key={app.slug}
            screen={screen}
            tall={app.screens.some(isTall)}
            backdrop={app.backdrop}
          />
          {app.screens.length > 1 && <Strip app={app} current={screen} />}
          <figcaption className="mt-4 max-w-[75ch] text-sm text-pretty text-muted-foreground">
            <span className="font-medium text-foreground">
              {app.name}, {screen.name.toLowerCase()}.
            </span>{' '}
            {screen.caption}
          </figcaption>
        </figure>
        <Words app={app} visit={visit} />
      </div>
    </section>
  )
}

const SIZES = '(min-width: 1024px) 62vw, 94vw'

// Pictures already fetched and decoded, by their sources. Held here so the browser keeps them.
const warmed = new Map<string, HTMLImageElement>()

/**
 * Once the page is at rest, fetches the pictures a click could ask for next: this app's other
 * screens, and every other app's first. The stage then changes with its picture already there,
 * and not a moment after the move has played.
 */
function useWarmPictures(app: App) {
  useEffect(() => {
    const next = [...app.screens, ...APPS.map((other) => other.screens[0])]
    const warm = () => {
      for (const screen of next) {
        const sources = sourcesOf(screen)
        if (warmed.has(sources)) continue
        const picture = new Image()
        picture.sizes = SIZES
        picture.srcset = sources
        warmed.set(sources, picture)
        // A picture that can't be fetched now is fetched when it's shown.
        picture.decode().catch(() => warmed.delete(sources))
      }
    }
    if (!('requestIdleCallback' in window)) {
      const timer = setTimeout(warm, 300)
      return () => clearTimeout(timer)
    }
    const idle = requestIdleCallback(warm, { timeout: 1500 })
    return () => cancelIdleCallback(idle)
  }, [app])
}

// The two landscape frames, as width over height: 16:10 is the shape of most pictures, and
// 5:4 is the frame of an app that has tall windows to show.
const WIDE = 16 / 10
const SQUARER = 5 / 4
const isShaped = (screen: Screen, frame: number) =>
  Math.abs(screen.width / screen.height - frame) < 0.02

const isTall = (screen: Screen) => screen.height > screen.width

/** `tall` when any of the app's screens is a tall window. */
function Picture({
  screen,
  tall,
  backdrop,
}: {
  screen: Screen
  tall: boolean
  backdrop: App['backdrop']
}) {
  // A tall window needs a taller frame, or it would be too small to read. From a tablet up,
  // every screen of that app gets the same frame, so the strip below doesn't move when one
  // is chosen. A phone has no room for that: there each picture gets the frame nearest its
  // own shape, and the strip is above the picture instead.
  const squarer = isShaped(screen, SQUARER)
  const frame = cn(
    isTall(screen) ? 'aspect-[4/5]' : squarer ? 'aspect-[5/4]' : 'aspect-[16/10]',
    tall ? 'sm:aspect-[5/4]' : 'sm:aspect-[16/10]',
  )
  // A picture in a frame of its own shape fills it. Any other sits on the desktop as a
  // window would, inset and with a shadow. Which one it is can differ on a phone.
  const fills = {
    phone: !isTall(screen) && (squarer || isShaped(screen, WIDE)),
    wider: isShaped(screen, tall ? SQUARER : WIDE),
  }
  return (
    <div className={cn('stage-shot desktop relative overflow-hidden rounded-xl', frame)}>
      {/* Kept under a picture that fills the frame too, so it's there when a window is chosen. */}
      {backdrop && (
        <img
          src={`${backdrop.base}-${backdrop.widths[0]}.webp`}
          srcSet={sourcesOf(backdrop)}
          sizes={SIZES}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      )}
      <div
        className={cn(
          'absolute inset-0 flex items-center justify-center',
          !fills.phone && 'max-sm:p-[4%]',
          !fills.wider && 'sm:p-[4%]',
        )}
      >
        <img
          // A new element for each screen, so the last picture never shows under the next
          // one's name while it loads.
          key={screen.id}
          src={`${screen.base}-${screen.widths[0]}.webp`}
          srcSet={sourcesOf(screen)}
          sizes={SIZES}
          width={screen.width}
          height={screen.height}
          alt={screen.alt}
          fetchPriority="high"
          // Drawn in the same frame it appears in, so the stage never moves in empty.
          decoding="sync"
          // The corners and the shadow are a window's. One that fills the frame has them
          // cut off by it.
          className={cn(
            'h-auto max-h-full w-auto max-w-full rounded-lg shadow-[0_24px_60px_-12px_rgb(0_0_0/0.7)]',
            fills.phone && 'max-sm:size-full max-sm:rounded-none max-sm:object-cover',
            fills.wider && 'sm:size-full sm:rounded-none sm:object-cover',
          )}
        />
      </div>
    </div>
  )
}

function Strip({ app, current }: { app: App; current: Screen }) {
  return (
    <nav
      aria-label={`${app.name}’s screens`}
      className="order-first -mx-1 mb-3 flex gap-2 overflow-x-auto p-1 sm:order-none sm:mt-3 sm:mb-0"
    >
      {app.screens.map((screen, index) => {
        const chosen = screen === current
        return (
          <Link
            key={screen.id}
            to="/{-$app}"
            params={{ app: app.slug }}
            // The first screen is the app's own address.
            search={{ screen: index === 0 ? undefined : screen.id }}
            replace
            resetScroll={false}
            viewTransition={{ types: ['screen'] }}
            aria-current={chosen ? 'true' : undefined}
            className="group w-28 shrink-0 rounded-lg"
          >
            <span className="relative block">
              <span
                className={cn(
                  'desktop flex aspect-[16/10] items-center justify-center overflow-hidden rounded-md outline-2 -outline-offset-1 transition-[outline-color,opacity] duration-200',
                  !chosen &&
                    'opacity-70 outline-transparent group-hover:opacity-100 group-hover:outline-input',
                )}
                // A tall window sits on the app's backdrop here too.
                style={
                  app.backdrop && isTall(screen)
                    ? {
                        background: `center / cover url(${app.backdrop.base}-${app.backdrop.widths[0]}.webp)`,
                      }
                    : undefined
                }
              >
                <img
                  src={`${screen.base}-${screen.widths[0]}.webp`}
                  alt=""
                  loading="lazy"
                  width={screen.width}
                  height={screen.height}
                  className={cn(
                    // A tall window is shown whole. Anything else covers the thumbnail.
                    isTall(screen)
                      ? 'max-h-[82%] w-auto max-w-[82%] rounded-[3px]'
                      : 'size-full object-cover',
                  )}
                />
              </span>
              {/* The chosen screen is outlined in the text color, and the outline slides to the
                  next one chosen. Focus is the ring, outside it, so the two never look alike. */}
              {chosen && (
                <m.span
                  layoutId={`strip-mark-${app.slug}`}
                  transition={{ duration: 0.28, ease: SETTLE }}
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-md outline-2 -outline-offset-1 outline-foreground"
                />
              )}
            </span>
            <span
              className={cn(
                'mt-1.5 block truncate text-xs transition-colors',
                chosen
                  ? 'font-medium text-foreground'
                  : 'text-muted-foreground group-hover:text-foreground',
              )}
            >
              {screen.name}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}

/** The app's icon, name and one line: what it is, before anything else. */
function Intro({ app }: { app: App }) {
  return (
    <div className="stage-intro min-w-0 [grid-area:intro]">
      <div className="flex items-center gap-3.5">
        <img src={app.icon} alt="" width={48} height={48} className="size-12 rounded-xl" />
        <h2 id="app-name" className="text-4xl font-semibold tracking-[-0.02em]">
          {app.name}
        </h2>
      </div>
      <p className="mt-4 text-lg leading-snug text-pretty">{app.line}</p>
    </div>
  )
}

function Words({ app, visit }: { app: App; visit: Visit }) {
  const version = visit.versions[app.slug]
  return (
    <div className="stage-words flex min-w-0 flex-col [grid-area:words] max-lg:mt-2 lg:mt-3">
      <p className="text-[0.95rem] leading-relaxed text-pretty text-muted-foreground">
        {app.about}
      </p>
      {/* A new one for each app, so a download started for one doesn't show under the next. */}
      <Downloads key={app.slug} app={app} on={visit.on} />

      <dl className="mt-5 space-y-1 text-sm text-muted-foreground">
        {version && (
          <div className="flex gap-2">
            <dt>Version</dt>
            <dd className="text-foreground tabular-nums">{version}</dd>
          </div>
        )}
        <div className="flex gap-2">
          <dt className="sr-only">Needs</dt>
          <dd className="text-pretty">
            {systemsOf(app)
              .map((system) => needsOf(app, system))
              .join('. ')}
            .
          </dd>
        </div>
      </dl>
      <ul className="mt-7 space-y-2 border-t pt-6 text-sm">
        {app.facts.map((fact) => (
          <li key={fact} className="flex gap-2.5">
            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-success" />
            {fact}
          </li>
        ))}
      </ul>
      <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm">
        <Source app={app} stars={visit.stars[app.slug]} />
        <Out href={releasesPage(app)}>{version ? `What’s new in ${version}` : 'What’s new'}</Out>
      </p>
    </div>
  )
}

/**
 * What the visitor is on. An iPad asks for the desktop site and says it's a Mac, and only its
 * touch screen gives it away, which the browser can tell and the server can't.
 */
function useSystem(on: Visit['on']): Visit['on'] {
  const touch = useSyncExternalStore(
    noChange,
    () => navigator.maxTouchPoints > 1,
    () => false,
  )
  return on === 'macos' && touch ? 'phone' : on
}
const noChange = () => () => {}

function Downloads({ app, on }: { app: App; on: Visit['on'] }) {
  const system = useSystem(on)
  const [started, setStarted] = useState<System | null>(null)
  const systems = systemsOf(app)
  if (system === 'phone') return <OnPhone app={app} systems={systems} />
  // The visitor's own system comes first and is the filled button. When the page can't tell
  // what they're on, or the app isn't made for it, no button is marked as theirs.
  const mine = systems.find((each) => each === system)
  const ordered = mine ? [mine, ...systems.filter((each) => each !== mine)] : systems
  const names = systems.map((each) => SYSTEMS[each].name)
  const only = `${app.name} runs on ${listed(names)} only.`
  // Said before the download, and pointing at the help for the system it's for.
  const warns = `${mine ? SYSTEMS[mine].name : listed(names)} will warn you once.`
  return (
    <div id="download" className="mt-6 scroll-mt-8">
      <div className="flex flex-col gap-2.5">
        {ordered.map((each) => (
          <a
            key={each}
            href={`/get/${app.slug}/${each}`}
            onClick={() => setStarted(each)}
            className={cn(
              buttonVariants({ variant: each === mine ? 'default' : 'outline' }),
              'h-12 gap-2.5 rounded-xl px-5 text-base',
              // The outline button's edge is raised to 3:1 against the stage, so it can be seen.
              each !== mine && 'dark:border-muted-foreground/70',
            )}
          >
            <Download aria-hidden className="size-[1.1rem]" />
            {/* One piece of text, or the button's gap would open up around the hidden name. */}
            <span>
              Download<span className="sr-only"> {app.name}</span> for {SYSTEMS[each].name}
            </span>
          </a>
        ))}
      </div>
      {(system === 'windows' || system === 'macos') && !mine && <Note>{only}</Note>}
      {mine === 'macos' && <Note>{appleSilicon}</Note>}
      {app.afterDownload && <Note>{app.afterDownload}</Note>}
      {/* Read out when it changes: once the download starts, the steps that come next. They
          open below the buttons as the note before them goes. */}
      <div aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {started ? (
            <m.div
              key="next"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.36, ease: SETTLE }}
              className="overflow-hidden"
            >
              <Next system={started} />
            </m.div>
          ) : (
            <m.div key="warns" exit={{ opacity: 0 }} transition={{ duration: 0.12 }}>
              <Note>
                {warns}{' '}
                <a
                  href={mine ? firstRunFor(mine) : '#first-run'}
                  onClick={() => mine && showFirstRun(mine)}
                  className={LINK}
                >
                  Here’s what to do
                </a>
                .
              </Note>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

// A Mac with an Intel chip says it's a Mac like any other, so the visitor is told how to check.
const appleSilicon = (
  <>
    Needs Apple silicon (M1 or later). <b className="font-medium text-foreground">About This Mac</b>{' '}
    shows your chip.
  </>
)

/** Once a download has started: what comes next, short, with the way to the full help. */
function Next({ system }: { system: System }) {
  return (
    <div className="pt-5">
      <p className="text-sm font-medium text-foreground">
        Next, open it. {SYSTEMS[system].name} warns you once.
      </p>
      <Numbered className="mt-3 space-y-2 text-sm">
        {SOON[system].map((step, index) => (
          // The steps are fixed and never reorder, so their place is their key.
          <NumberedStep key={index}>
            <span className="text-pretty">{step}</span>
          </NumberedStep>
        ))}
      </Numbered>
      <p className="mt-3 text-sm">
        <a href={firstRunFor(system)} onClick={() => showFirstRun(system)} className={LINK}>
          See what the warnings look like
        </a>
      </p>
    </div>
  )
}

/** On a phone or tablet: the way to get this page to a computer, and the downloads if wanted. */
function OnPhone({ app, systems }: { app: App; systems: System[] }) {
  const [said, setSaid] = useState<string | null>(null)
  async function send() {
    const url = new URL(`/${app.slug}`, location.origin).href
    if (typeof navigator.share === 'function') {
      // Closing the share sheet rejects, and that's no failure.
      await navigator.share({ title: app.name, text: app.line, url }).catch(() => {})
      return
    }
    try {
      await navigator.clipboard.writeText(url)
      setSaid('Link copied. Send it to yourself.')
    } catch {
      setSaid(`Couldn’t copy the link. It’s ${url}`)
    }
  }
  return (
    <div id="download" className="mt-6 scroll-mt-8">
      <button
        type="button"
        onClick={() => void send()}
        className={cn(buttonVariants(), 'h-12 w-full gap-2.5 rounded-xl px-5 text-base')}
      >
        <Send aria-hidden className="size-[1.1rem]" />
        Send this page to your computer
      </button>
      <div aria-live="polite">{said && <Note>{said}</Note>}</div>
      <Note>
        These apps run on a computer. Or download it here for{' '}
        {systems.map((each, index) => (
          <span key={each}>
            {index > 0 && ' or '}
            <a href={`/get/${app.slug}/${each}`} className={LINK}>
              {SYSTEMS[each].name}
            </a>
          </span>
        ))}
        .
      </Note>
    </div>
  )
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="mt-2.5 text-sm text-pretty text-muted-foreground">{children}</p>
}

// Below this a count says "nobody uses it" to someone who doesn't know GitHub, so it's left out.
const STARS_WORTH_SHOWING = 10

/** The link to an app's source, with its stars on GitHub once there are enough to mean something. */
function Source({ app, stars }: { app: App; stars: number | null | undefined }) {
  return (
    <a
      href={`https://github.com/${app.repo}`}
      className="group inline-flex h-8 items-stretch rounded-lg border border-input text-foreground transition-colors hover:border-muted-foreground"
    >
      <span className="flex items-center gap-1.5 px-2.5">
        <Star
          aria-hidden
          className="size-3.5 text-muted-foreground transition-colors group-hover:fill-secondary group-hover:text-secondary"
        />
        Source on GitHub
      </span>
      {stars && stars >= STARS_WORTH_SHOWING ? (
        <span className="flex items-center border-l border-input px-2.5 text-muted-foreground tabular-nums transition-colors group-hover:border-muted-foreground group-hover:text-foreground">
          {compact(stars)}
          <span className="sr-only">{stars === 1 ? ' star' : ' stars'}</span>
        </span>
      ) : null}
    </a>
  )
}

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-1 rounded-sm text-foreground underline decoration-input transition-colors hover:decoration-foreground"
    >
      {children}
      <ArrowUpRight
        aria-hidden
        className="size-3.5 text-muted-foreground transition-transform duration-200 ease-settle group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  )
}
