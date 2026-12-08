import { cn } from '@nerdstep/medina/lib/utils'
import { buttonVariants } from '@nerdstep/medina/ui/button'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Check, Download, Star } from 'lucide-react'
import { useEffect } from 'react'

import {
  type App,
  APPS,
  compact,
  needsOf,
  releasesPage,
  type Screen,
  sourcesOf,
  SYSTEMS,
  systemsOf,
} from '@/lib/apps'
import type { Visit } from '@/lib/visit'

/** The chosen app at full size: its screens on the left, what it is and its downloads beside them. */
export function Stage({ app, screen, visit }: { app: App; screen: Screen; visit: Visit }) {
  useWarmPictures(app)
  return (
    <section
      aria-labelledby="app-name"
      className="dark rounded-b-2xl border bg-card text-card-foreground"
    >
      <div className="grid gap-x-10 gap-y-8 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_25rem]">
        {/* On a phone the strip comes first, so it stays put under the thumb while pictures of
            different heights change below it. */}
        <figure className="flex min-w-0 flex-col">
          <Picture
            key={app.slug}
            screen={screen}
            tall={app.screens.some(isTall)}
            backdrop={app.backdrop}
          />
          {app.screens.length > 1 && <Strip app={app} current={screen} />}
          <figcaption className="mt-4 text-sm text-pretty text-muted-foreground">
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
            <span
              className={cn(
                'desktop flex aspect-[16/10] items-center justify-center overflow-hidden rounded-md outline-2 -outline-offset-1 transition-[outline-color,opacity] duration-200',
                chosen
                  ? 'outline-ring'
                  : 'opacity-70 outline-transparent group-hover:opacity-100 group-hover:outline-input',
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
            <span
              className={cn(
                'mt-1.5 block truncate text-xs transition-colors',
                chosen ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground',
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

function Words({ app, visit }: { app: App; visit: Visit }) {
  const version = visit.versions[app.slug]
  return (
    <div className="stage-words flex min-w-0 flex-col">
      <div className="flex items-center gap-3.5">
        <img src={app.icon} alt="" width={48} height={48} className="size-12 rounded-xl" />
        <h2 id="app-name" className="text-4xl font-semibold tracking-[-0.02em]">
          {app.name}
        </h2>
      </div>
      <p className="mt-4 text-lg leading-snug text-pretty">{app.line}</p>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-pretty text-muted-foreground">
        {app.about}
      </p>
      <Downloads app={app} on={visit.on} />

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

function Downloads({ app, on }: { app: App; on: Visit['on'] }) {
  const systems = systemsOf(app)
  // The visitor's own system comes first and is the filled button. When the page can't tell
  // what they're on, or the app isn't made for it, no button is marked as theirs.
  const mine = systems.find((system) => system === on)
  const ordered = mine ? [mine, ...systems.filter((system) => system !== mine)] : systems
  const only = `${app.name} runs on ${systems.map((system) => SYSTEMS[system].name).join(' and ')} only.`
  return (
    <div className="mt-6">
      <div className="flex flex-col gap-2.5">
        {ordered.map((system) => (
          <a
            key={system}
            href={`/get/${app.slug}/${system}`}
            className={cn(
              buttonVariants({ variant: system === mine ? 'default' : 'outline' }),
              'h-12 gap-2.5 rounded-xl px-5 text-base',
            )}
          >
            <Download aria-hidden className="size-[1.1rem]" />
            Download for {SYSTEMS[system].name}
          </a>
        ))}
      </div>
      {on === 'phone' && (
        <Note>These apps run on a computer. Open this page on yours to download one.</Note>
      )}
      {(on === 'windows' || on === 'macos') && !mine && <Note>{only}</Note>}
      {app.afterDownload && <Note>{app.afterDownload}</Note>}
    </div>
  )
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="mt-2.5 text-sm text-pretty text-muted-foreground">{children}</p>
}

/** The link to an app's source, with its stars on GitHub once it has any. */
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
      {stars ? (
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
