import { createFileRoute, getRouteApi, notFound } from '@tanstack/react-router'

import { AppPage, screenSearch } from '@/components/app-page'
import { APPS, findApp, leadFor, SYSTEMS, systemsOf } from '@/lib/apps'
import { headFor, listed, SITE } from '@/lib/site'

// One route for the front page and for every app's own address, so going from `/` to
// `/tycho` changes the page in place and doesn't build it again. The front page opens on the
// first app made for the visitor's system (see `leadFor`). What it says when it's shared is the
// first app on the shelf's, since a link preview has no system.
const appAt = (slug: string | undefined) => (slug === undefined ? APPS[0] : findApp(slug))

const root = getRouteApi('__root__')

export const Route = createFileRoute('/{-$app}')({
  validateSearch: screenSearch,
  loader: ({ params }) => {
    if (params.app === undefined) return null
    const app = findApp(params.app)
    if (!app) throw notFound()
    return app.slug
  },
  head: ({ params }) => {
    const app = appAt(params.app)
    if (!app) return { meta: [{ title: SITE.name }] }
    const image = `${app.screens[0].base}-${app.screens[0].widths[0]}.webp`
    if (params.app === undefined) {
      return headFor({
        title: SITE.title,
        description: SITE.description,
        path: '/',
        image,
      })
    }
    const systems = listed(systemsOf(app).map((system) => SYSTEMS[system].name))
    return headFor({
      title: `${app.name}: ${app.line.replace(/\.$/, '')}`,
      description: `${app.line} Free for ${systems}, with no account and nothing collected about you.`,
      path: `/${app.slug}`,
      image,
    })
  },
  component: AppRoute,
})

function AppRoute() {
  const slug = Route.useLoaderData()
  const { on } = root.useLoaderData()
  const app = slug === null ? leadFor(on) : findApp(slug)
  const { screen } = Route.useSearch()
  // The loader has already turned an unknown app away.
  return app ? <AppPage app={app} screen={screen} /> : null
}
