import { cn } from '@nerdstep/medina/lib/utils'
import { ArrowUpRight } from 'lucide-react'
import { m } from 'motion/react'
import { useEffect, useState } from 'react'

import { type App, APPS, type System, SYSTEMS } from '@/lib/apps'
import { SETTLE } from '@/lib/motion'
import type { Visit } from '@/lib/visit'

import { EdgeWarning, MacBlocked, MacNotOpened, SmartScreen } from './dialogs'

export const LINK =
  'text-foreground underline decoration-input transition-colors hover:decoration-foreground'

/** Where the help for a system starts, for links from the download. */
export const firstRunFor = (system: System) => `#first-run-${system}`

const SHOW = 'first-run:show'

/**
 * Turns the first run to a system's steps. A link to them calls this as it goes there, since
 * following the same address twice doesn't tell the page anything.
 */
export function showFirstRun(system: System) {
  dispatchEvent(new CustomEvent<System>(SHOW, { detail: system }))
}

const SYSTEM_AT: Record<string, System> = {
  [firstRunFor('windows')]: 'windows',
  [firstRunFor('macos')]: 'macos',
}

/**
 * The system the first run shows: the visitor's own to begin with (Windows when the page can't
 * tell), then whichever a link or the switch asks for.
 */
function useShownSystem(on: Visit['on']) {
  const [system, setSystem] = useState<System>(on === 'macos' ? 'macos' : 'windows')
  useEffect(() => {
    const fromAddress = () => {
      const asked = SYSTEM_AT[location.hash]
      if (asked) setSystem(asked)
    }
    const fromLink = (event: Event) => {
      if (event instanceof CustomEvent && Object.hasOwn(SYSTEMS, event.detail)) {
        setSystem(event.detail)
      }
    }
    // A page opened at one of the addresses shows that system.
    requestAnimationFrame(fromAddress)
    addEventListener('hashchange', fromAddress)
    addEventListener(SHOW, fromLink)
    return () => {
      removeEventListener('hashchange', fromAddress)
      removeEventListener(SHOW, fromLink)
    }
  }, [])
  return [system, setSystem] as const
}

/** One step: what to do, and the warning it answers when there is one. */
interface Step {
  says: React.ReactNode
  picture?: React.ReactNode
}

/** The app the drawings show for a system: the chosen one, or the first made for it. */
function shownFor(app: App, system: System): App {
  return app.installers[system] ? app : (APPS.find((other) => other.installers[system]) ?? app)
}

/** The installer's name as it lands in the downloads, with its version when we know it. */
function fileOf(app: App, system: System, versions: Visit['versions']): string {
  const file = app.installers[system] ?? ''
  const version = versions[app.slug]
  return version ? file.replace('{version}', version) : file.replace('_{version}', '')
}

/** What the first run looks like on each system, said before it's met, with the warnings drawn. */
export function FirstRun({ app, visit }: { app: App; visit: Visit }) {
  const versions = visit.versions
  const [system, setSystem] = useShownSystem(visit.on)
  const pc = shownFor(app, 'windows')
  const mac = shownFor(app, 'macos')
  const windows: Step[] = [
    {
      says: (
        <>
          If the browser says the file isn’t commonly downloaded, choose the three dots, then{' '}
          <b>Keep</b>, <b>Show more</b> and <b>Keep anyway</b>.
        </>
      ),
      picture: <EdgeWarning file={fileOf(pc, 'windows', versions)} />,
    },
    {
      says: <>Run the installer. Manifesto’s is in a zip, so extract that first.</>,
    },
    {
      says: (
        <>
          Choose <b>More info</b>, then <b>Run anyway</b>.
        </>
      ),
      picture: <SmartScreen />,
    },
  ]
  const macos: Step[] = [
    {
      says: (
        <>
          Open the <code>.dmg</code> and drag the app to Applications.
        </>
      ),
    },
    {
      says: (
        <>
          Open the app, and choose <b>Done</b>, not <b>Move to Trash</b>.
        </>
      ),
      picture: <MacNotOpened app={mac} />,
    },
    {
      says: (
        <>
          In <b>System Settings</b>, open <b>Privacy &amp; Security</b>, scroll to Security and
          choose <b>Open Anyway</b>.
        </>
      ),
      picture: <MacBlocked app={mac} />,
    },
    {
      says: (
        <>
          Choose <b>Open Anyway</b> again and enter your password. It won’t ask again.
        </>
      ),
    },
  ]
  return (
    <section
      aria-labelledby="first-run"
      className="mx-auto grid w-full max-w-336 gap-x-16 gap-y-8 px-5 pt-20 sm:px-8 lg:grid-cols-2 lg:pt-28"
    >
      {/* Where the links from the download land. Both are always here, so either can be
          scrolled to before the switch has turned. */}
      <span id={firstRunFor('windows').slice(1)} className="sr-only scroll-mt-8" />
      <span id={firstRunFor('macos').slice(1)} className="sr-only scroll-mt-8" />
      <div className="lg:sticky lg:top-8 lg:self-start">
        <h2 id="first-run" className="text-2xl font-semibold tracking-[-0.02em]">
          Expect a warning the first time
        </h2>
        <p className="mt-3 max-w-[60ch] text-pretty text-muted-foreground">
          These apps are unsigned, so you’ll see a warning the first time. It’s about the missing
          signature, not anything found in the app.
        </p>
        <Switch system={system} onChange={setSystem} />
      </div>
      <Steps key={system} system={system} steps={system === 'windows' ? windows : macos} />
    </section>
  )
}

const NAMES: Record<System, string> = { windows: 'Windows', macos: 'Mac' }

/** Windows or Mac, side by side. The chosen one's fill slides across to the other. */
function Switch({ system, onChange }: { system: System; onChange: (system: System) => void }) {
  return (
    <fieldset className="mt-6 inline-flex rounded-xl border p-1 text-sm">
      <legend className="sr-only">Show the steps for</legend>
      {(['windows', 'macos'] as const).map((each) => (
        <button
          key={each}
          type="button"
          aria-pressed={each === system}
          onClick={() => onChange(each)}
          className={cn(
            'relative rounded-lg px-4 py-1.5 transition-colors',
            each === system
              ? 'font-medium text-foreground'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {each === system && (
            <m.span
              layoutId="first-run-switch"
              transition={{ duration: 0.28, ease: SETTLE }}
              className="absolute inset-0 rounded-lg bg-muted"
            />
          )}
          <span className="relative">{NAMES[each]}</span>
        </button>
      ))}
    </fieldset>
  )
}

function Steps({ system, steps }: { system: System; steps: Step[] }) {
  return (
    <div>
      <h3 className="sr-only">{system === 'windows' ? 'On Windows' : 'On a Mac'}</h3>
      <Numbered className="space-y-5 text-[0.95rem]">
        {steps.map((step, index) => (
          // The steps are fixed and never reorder, so their place is their key.
          <NumberedStep key={index}>
            <span className="block max-w-[60ch] text-pretty">{step.says}</span>
            {step.picture}
          </NumberedStep>
        ))}
      </Numbered>
    </div>
  )
}

/** The same steps, short, for under the download once it has started. */
export const SOON: Record<System, React.ReactNode[]> = {
  windows: [
    <>If the browser says the file isn’t commonly downloaded, keep it.</>,
    <>
      Run it, then choose <b>More info</b> and <b>Run anyway</b>.
    </>,
  ],
  macos: [
    <>Drag the app to Applications and open it.</>,
    <>
      Choose <b>Done</b>, not <b>Move to Trash</b>.
    </>,
    <>
      In Privacy &amp; Security, choose <b>Open Anyway</b>.
    </>,
  ],
}

/** A numbered list with the numbers in small circles, as the install steps are. */
export function Numbered({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <ol
      className={cn(
        'text-muted-foreground [counter-reset:step] [&_b]:font-medium [&_b]:text-foreground [&_code]:text-foreground',
        className,
      )}
    >
      {children}
    </ol>
  )
}

export function NumberedStep({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 [counter-increment:step]">
      <span
        aria-hidden
        className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium text-foreground tabular-nums before:content-[counter(step)]"
      />
      <span className="min-w-0 flex-1">{children}</span>
    </li>
  )
}

/** When the apps go online, which is almost never. */
export function WhatStays() {
  return (
    <section
      aria-labelledby="what-stays"
      className="mx-auto grid w-full max-w-336 gap-x-16 gap-y-8 px-5 pt-20 pb-24 sm:px-8 lg:grid-cols-2 lg:pt-28"
    >
      <div>
        <h2 id="what-stays" className="text-2xl font-semibold tracking-[-0.02em]">
          What stays on your computer
        </h2>
        <p className="mt-3 max-w-[60ch] text-pretty text-muted-foreground">
          No accounts, and nothing collected about you. This is every time an app goes online. A
          version check shows GitHub your IP address, and the code is public, so you can check.
        </p>
      </div>
      <dl className="max-w-[60ch] space-y-3 text-[0.95rem] lg:pt-1">
        {APPS.map((app) => (
          <div key={app.slug} className="flex gap-4">
            <dt className="w-24 shrink-0 font-medium">
              {app.privacy ? (
                <a href={app.privacy} className={`group inline-flex items-center gap-1 ${LINK}`}>
                  {app.name}
                  <ArrowUpRight
                    aria-hidden
                    className="size-3.5 text-muted-foreground transition-transform duration-200 ease-settle group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ) : (
                app.name
              )}
            </dt>
            <dd className="text-pretty text-muted-foreground">{app.online}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
