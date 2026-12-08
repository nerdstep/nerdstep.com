import { cn } from '@nerdstep/medina/lib/utils'
import { Ellipsis, Trash2, TriangleAlert } from 'lucide-react'
import { m, type Variants } from 'motion/react'

import type { App } from '@/lib/apps'
import { SETTLE } from '@/lib/motion'

// Drawings of the warnings a visitor meets the first time, so they know them on sight. Each is
// a window on the desktop the screenshots sit on, with the button to press marked. They carry
// the systems' own colors and type, not the site's: they are pictures of Windows and macOS.
const WINDOWS_TYPE = { fontFamily: '"Segoe UI Variable Text", "Segoe UI", system-ui, sans-serif' }
const MAC_TYPE = { fontFamily: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif' }
const SMARTSCREEN_BLUE = 'bg-[#0063b1]'
const MAC_PANEL = 'bg-[#ececec] text-[#1d1d1f]'

/** The window shadow, as the stage's screenshots have it. */
const WINDOW = 'shadow-[0_24px_60px_-12px_rgb(0_0_0/0.7)]'

// The one moment on the page that moves on its own. When a drawing comes into view, its window
// settles into place as a dialog would open, and then the control to press sends out one ring.
// Everything starts where it can be seen, so a page without scripts loses only the movement.
const RISE: Variants = {
  rest: { y: 14 },
  shown: { y: 0, transition: { duration: 0.6, ease: SETTLE } },
}
// The ring grows by its outline's offset, not by scale, so it spreads the same distance around
// a small icon and a wide button.
const PING: Variants = {
  rest: { opacity: 0 },
  shown: {
    opacity: [0, 0.9, 0],
    outlineOffset: ['2px', '2px', '12px'],
    transition: { delay: 0.5, duration: 1.1, times: [0, 0.12, 1], ease: 'easeOut' },
  },
}

/**
 * A drawing in a frame of the stage's own surface, so it reads as one in light and in dark. A
 * screen reader hears what it shows, not the drawn words.
 */
function Scene({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <m.div
      initial="rest"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
      className="dark mt-3 flex max-w-[24rem] border bg-card items-center justify-center overflow-hidden rounded-xl px-5 py-6 sm:px-7 sm:py-8"
    >
      <span className="sr-only">{label}</span>
      <m.div aria-hidden variants={RISE} className="flex w-full justify-center">
        {children}
      </m.div>
    </m.div>
  )
}

/**
 * What to press: marked in the focus color with a dark gap, so it reads on a light panel and a
 * blue one, and pinged once when the drawing comes into view.
 */
function Press({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        'relative outline-2 outline-offset-2 outline-ring ring-2 ring-background',
        className,
      )}
    >
      {children}
      <m.span
        variants={PING}
        className="pointer-events-none absolute inset-0 rounded-[inherit] outline-2 outline-offset-2 outline-ring"
      />
    </span>
  )
}

/** Edge's download list, when an installer is new to it. */
export function EdgeWarning({ file }: { file: string }) {
  return (
    <Scene label="Edge’s download list, saying the installer isn’t commonly downloaded, with the three dots beside it marked">
      <div
        className={cn('w-full max-w-76 rounded-lg bg-white p-2.5 text-[#1b1b1b]', WINDOW)}
        style={WINDOWS_TYPE}
      >
        <p className="px-1 text-[0.8rem] font-semibold">Downloads</p>
        <div className="mt-2 flex gap-2 rounded-md bg-[#f3f3f3] p-2.5">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 fill-[#fce100] text-[#1b1b1b]" />
          <p className="min-w-0 flex-1 text-[0.7rem] leading-snug wrap-anywhere">
            <span className="font-semibold">{file}</span> isn’t commonly downloaded. Make sure you
            trust {file} before you open it.
          </p>
          <span className="flex shrink-0 items-start gap-1.5 text-[#5f5f5f]">
            <Trash2 className="size-4" />
            <Press className="flex rounded-[3px] text-[#1b1b1b]">
              <Ellipsis className="size-4" />
            </Press>
          </span>
        </div>
      </div>
    </Scene>
  )
}

/** Windows SmartScreen, before More info is chosen. */
export function SmartScreen() {
  return (
    <Scene label="Windows’ warning, “Windows protected your PC”, with More info marked">
      <div
        className={cn('w-full max-w-76 p-5 text-white', SMARTSCREEN_BLUE, WINDOW)}
        style={WINDOWS_TYPE}
      >
        <p className="text-[1.3rem] leading-tight font-light">Windows protected your PC</p>
        <p className="mt-3 text-[0.72rem] leading-snug">
          Microsoft Defender SmartScreen prevented an unrecognized app from starting. Running this
          app might put your PC at risk.
        </p>
        <p className="mt-2 text-[0.72rem]">
          <Press className="rounded-xs underline">More info</Press>
        </p>
        <div className="mt-7 flex justify-end">
          <span className="border border-white/80 px-5 py-1 text-[0.72rem]">Don’t run</span>
        </div>
      </div>
    </Scene>
  )
}

/** macOS, the first time an app that isn't notarized is opened. */
export function MacNotOpened({ app }: { app: App }) {
  return (
    <Scene
      label={`macOS saying “${app.name}” wasn’t opened, with Done marked and Move to Trash beside it`}
    >
      <div
        className={cn(
          'flex w-full max-w-62 flex-col items-center rounded-2xl p-4 text-center',
          MAC_PANEL,
          WINDOW,
        )}
        style={MAC_TYPE}
      >
        <img src={app.icon} alt="" width={44} height={44} className="size-11 rounded-[10px]" />
        <p className="mt-2.5 text-[0.78rem] font-semibold">“{app.name}” Not Opened</p>
        <p className="mt-1 text-[0.66rem] leading-snug">
          Apple could not verify “{app.name}” is free of malware that may harm your Mac or
          compromise your privacy.
        </p>
        <div className="mt-4 flex w-full flex-col gap-1.5 text-[0.72rem]">
          <Press className="block rounded-md bg-white py-1">Done</Press>
          <span className="rounded-md bg-white py-1">Move to Trash</span>
        </div>
      </div>
    </Scene>
  )
}

/** System Settings, Privacy & Security, scrolled down to the app it blocked. */
export function MacBlocked({ app }: { app: App }) {
  return (
    <Scene
      label={`Privacy & Security in System Settings, saying “${app.name}” was blocked, with Open Anyway marked`}
    >
      <div className={cn('w-full max-w-76 rounded-xl p-3.5', MAC_PANEL, WINDOW)} style={MAC_TYPE}>
        <p className="px-0.5 text-[0.78rem] font-semibold">Security</p>
        <div className="mt-2 flex items-center justify-between gap-3 rounded-lg bg-white p-3 text-[0.7rem] leading-snug">
          <p>“{app.name}” was blocked to protect your Mac.</p>
          <Press className="shrink-0 rounded-md bg-[#e5e5ea] px-2.5 py-1 font-medium whitespace-nowrap">
            Open Anyway
          </Press>
        </div>
      </div>
    </Scene>
  )
}
