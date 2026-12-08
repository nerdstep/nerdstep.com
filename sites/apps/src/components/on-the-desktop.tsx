import { Link } from '@tanstack/react-router'

import { APPS, sourcesOf } from '@/lib/apps'
import { listed } from '@/lib/site'

const PICTURE = { base: '/img/apps/on-the-desktop', widths: [800, 1600] }

/** The panels the apps can put on the desktop, together as they line up there. */
export function OnTheDesktop() {
  const apps = APPS.filter((app) => app.panel)
  return (
    <section
      aria-labelledby="on-the-desktop"
      className="mx-auto grid w-full max-w-[84rem] items-center gap-x-16 gap-y-10 px-5 pt-20 sm:px-8 lg:grid-cols-2 lg:pt-28"
    >
      <div>
        <h2 id="on-the-desktop" className="text-2xl font-semibold tracking-[-0.02em]">
          On your desktop, behind your windows
        </h2>
        <p className="mt-3 max-w-[60ch] text-pretty text-muted-foreground">
          On Windows, {listed(apps.map((app) => app.name))} can each put a small panel on your
          desktop. Each is off until you turn it on. Turn on more than one and they line up in the
          same corner.
        </p>
        <dl className="mt-6 max-w-[60ch] space-y-4 text-[0.95rem]">
          {apps.map((app) => (
            <div key={app.slug} className="flex gap-3.5">
              <img src={app.icon} alt="" width={36} height={36} className="size-9 rounded-lg" />
              <div>
                <dt className="font-medium">
                  <Link
                    to="/{-$app}"
                    params={{ app: app.slug }}
                    search={{ screen: 'desktop' }}
                    className="underline decoration-input transition-colors hover:decoration-foreground"
                  >
                    {app.name}
                  </Link>
                </dt>
                <dd className="text-pretty text-muted-foreground">{app.panel}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
      {/* On a phone the picture is cut to the corner the panels are in, so they stay readable. */}
      <img
        src={`${PICTURE.base}-${PICTURE.widths[0]}.webp`}
        srcSet={sourcesOf(PICTURE)}
        sizes="(min-width: 1024px) 46vw, (min-width: 640px) 94vw, 190vw"
        width={1600}
        height={1000}
        loading="lazy"
        alt="A corner of a Windows desktop with three small panels lined up: Tightbeam’s says Sam is typing, Tycho’s is playing Get Lucky by Daft Punk, and ROCI’s shows the load of the CPU, GPU, memory and video memory"
        className="aspect-[4/5] w-full rounded-xl object-cover object-right-bottom sm:aspect-[16/10]"
      />
    </section>
  )
}
