import { createFileRoute, notFound } from '@tanstack/react-router'

import { AppPage, screenSearch } from '@/components/app-page'
import { findApp } from '@/lib/apps'
import { headFor, SITE } from '@/lib/site'

export const Route = createFileRoute('/$app')({
  validateSearch: screenSearch,
  loader: ({ params }) => {
    const app = findApp(params.app)
    if (!app) throw notFound()
    return app.slug
  },
  head: ({ params }) => {
    const app = findApp(params.app)
    if (!app) return { meta: [{ title: SITE.name }] }
    return headFor({
      title: `${app.name}: ${app.line.replace(/\.$/, '')}`,
      description: app.about,
      path: `/${app.slug}`,
      image: `${app.screens[0].base}-${app.screens[0].widths[0]}.webp`,
    })
  },
  component: AppRoute,
})

function AppRoute() {
  const app = findApp(Route.useLoaderData())
  const { screen } = Route.useSearch()
  // The loader has already turned an unknown app away.
  return app ? <AppPage app={app} screen={screen} /> : null
}
