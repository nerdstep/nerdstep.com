import { cn } from '@nerdstep/medina/lib/utils'
import { Link } from '@tanstack/react-router'

import { type App, APPS } from '@/lib/apps'

/**
 * The four apps side by side. The chosen one joins the stage below it. With none chosen (the
 * not-found page), every tab is a way back to an app.
 */
export function Shelf({ current }: { current?: App }) {
  const at = current ? APPS.indexOf(current) : -1
  return (
    <nav aria-label="Apps" className="relative z-10 grid grid-cols-4">
      {APPS.map((app, index) => {
        const chosen = app === current
        return (
          <Link
            key={app.slug}
            to="/{-$app}"
            params={{ app: app.slug }}
            resetScroll={false}
            // Toward the chosen app. Choosing the one already there only changes its screen.
            viewTransition={{ types: [chosen ? 'screen' : index > at ? 'next' : 'prev'] }}
            aria-current={chosen ? 'page' : undefined}
            className={cn(
              'group relative flex flex-col items-center gap-2 rounded-t-xl px-2 pt-4 pb-3.5 text-center outline-offset-[-2px] sm:px-4 lg:flex-row lg:items-start lg:gap-3.5 lg:px-5 lg:text-left',
              chosen
                ? // The stage is always dark, so the tab that joins it is too.
                  'dark -mb-px border border-b-0 bg-card text-card-foreground'
                : 'text-foreground transition-colors duration-200 hover:bg-muted/70',
            )}
          >
            {chosen && (
              <span
                aria-hidden
                className="shelf-mark absolute inset-x-4 top-0 h-0.5 rounded-b-full bg-secondary lg:inset-x-5"
              />
            )}
            <img
              src={app.icon}
              alt=""
              width={40}
              height={40}
              className={cn(
                'size-9 shrink-0 rounded-[10px] transition-transform duration-300 ease-settle lg:size-10',
                !chosen && 'group-hover:-translate-y-0.5',
              )}
            />
            <span className="min-w-0">
              <span className="block font-heading text-sm font-semibold sm:text-base lg:text-lg lg:leading-6">
                {app.name}
              </span>
              <span
                className={cn(
                  'mt-0.5 hidden text-sm leading-snug text-balance lg:block',
                  chosen
                    ? 'text-muted-foreground'
                    : 'text-muted-foreground group-hover:text-foreground',
                )}
              >
                {app.question}
              </span>
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
