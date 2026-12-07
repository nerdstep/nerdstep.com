import { createRootRoute, HeadContent, Link, Outlet, Scripts } from '@tanstack/react-router'

import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { APPS } from '@/lib/apps'
import { SITE } from '@/lib/site'
import { getVisit } from '@/lib/visit'

import css from '@/styles.css?url'

function Document({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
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
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}

function NotFound() {
  return (
    <div className="mx-auto w-full max-w-[84rem] px-5 py-24 sm:px-8">
      <h1 className="text-4xl font-semibold tracking-[-0.02em]">There’s no app at this address.</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        You may be looking for{' '}
        {APPS.map((app, index) => (
          <span key={app.slug}>
            {index > 0 && (index === APPS.length - 1 ? ' or ' : ', ')}
            <Link
              to="/{-$app}"
              params={{ app: app.slug }}
              className="text-foreground underline decoration-input transition-colors hover:decoration-foreground"
            >
              {app.name}
            </Link>
          </span>
        ))}
        .
      </p>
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
