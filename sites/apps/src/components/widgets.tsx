import { Link } from '@tanstack/react-router'

import { APPS, sourcesOf } from '@/lib/apps'
import { listed } from '@/lib/site'

const PICTURE = { base: '/img/apps/desktop-widgets', widths: [800, 1600] }

/** The widgets the apps can put on the desktop, together as they line up there. */
export function Widgets() {
  const apps = APPS.filter((app) => app.widget)
  return (
    <section
      aria-labelledby="widgets"
      className="mx-auto grid w-full max-w-[84rem] items-center gap-x-16 gap-y-10 px-5 pt-20 sm:px-8 lg:grid-cols-2 lg:pt-28"
    >
      <div>
        <h2 id="widgets" className="text-2xl font-semibold tracking-[-0.02em]">
          Widgets for your desktop
        </h2>
        <p className="mt-3 max-w-[60ch] text-pretty text-muted-foreground">
          On Windows, {listed(apps.map((app) => app.name))} can each put a small widget on your
          desktop. Each is off until you turn it on, and they line up in one corner.
        </p>
        {/* The picture shows what each widget shows. These go to each app's own picture of it. */}
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[0.95rem]">
          {apps.map((app) => (
            <li key={app.slug}>
              <Link
                to="/{-$app}"
                params={{ app: app.slug }}
                search={{ screen: 'widget' }}
                className="group inline-flex items-center gap-2.5 rounded-lg font-medium"
              >
                <img src={app.icon} alt="" width={28} height={28} className="size-7 rounded-md" />
                <span className="underline decoration-input transition-colors group-hover:decoration-foreground">
                  {app.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {/* On a phone the picture is cut to the corner the widgets are in, so they stay readable. */}
      <img
        src={`${PICTURE.base}-${PICTURE.widths[0]}.webp`}
        srcSet={sourcesOf(PICTURE)}
        sizes="(min-width: 1024px) 46vw, (min-width: 640px) 94vw, 190vw"
        width={1600}
        height={1000}
        loading="lazy"
        alt="A corner of a Windows desktop with three small widgets lined up: Tightbeam’s says Sam is typing, Tycho’s is playing Get Lucky by Daft Punk, and ROCI’s shows the load of the CPU, GPU, memory and video memory"
        className="aspect-[4/5] w-full rounded-xl object-cover object-right-bottom sm:aspect-[16/10]"
      />
    </section>
  )
}
