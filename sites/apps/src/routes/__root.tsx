import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useRouterState,
} from '@tanstack/react-router'
import { domMax, LazyMotion, MotionConfig } from 'motion/react'

import { Shelf } from '@/components/shelf'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SITE } from '@/lib/site'
import { getVisit } from '@/lib/visit'

import css from '@/styles.css?url'

function Document({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // Extensions such as LastPass add attributes to <html> before React loads.
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      {/* A short page still has its footer at the bottom of the window. */}
      <body className="flex min-h-dvh flex-col">
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function Layout() {
  // An app's page has a download to skip to. The not-found page doesn't.
  const download = useRouterState({
    // A page that isn't found carries its not-found on a match, and has no download.
    select: (state) =>
      state.matches.some((match) => match.routeId === '/{-$app}') &&
      state.matches.every((match) => !match.error),
  })
  // Motion's features load once for the page. `domMax` because the strip's mark slides between
  // screens, which is a layout animation. Movement follows the visitor's reduced-motion setting.
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        {download && (
          <a
            href="#download"
            className="sr-only rounded-lg bg-card px-4 py-2.5 text-sm font-medium text-card-foreground focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-50"
          >
            Skip to the download
          </a>
        )}
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </MotionConfig>
    </LazyMotion>
  )
}

/** An address with no app: the shelf with nothing chosen, over an empty desktop. */
function NotFound() {
  return (
    <div className="mx-auto w-full max-w-336 px-5 pt-8 pb-24 sm:px-8 lg:pt-6">
      <Shelf />
      <section className="dark rounded-b-2xl border bg-card p-4 text-card-foreground sm:p-6">
        <div className="desktop flex aspect-4/3 w-full flex-col items-center justify-center rounded-xl px-6 text-center sm:aspect-21/9">
          <h1 className="text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-4xl">
            There’s no app at this address.
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">Choose one above.</p>
        </div>
      </section>
    </div>
  )
}

export const Route = createRootRoute({
  // Each app's newest version and the visitor's system: asked once, and kept while they
  // move between apps.
  loader: () => getVisit(),
  staleTime: Infinity,
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'color-scheme', content: 'light dark' },
      { title: SITE.name },
    ],
    links: [
      { rel: 'stylesheet', href: css },
      { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
    ],
  }),
  component: Layout,
  notFoundComponent: NotFound,
  shellComponent: Document,
})
