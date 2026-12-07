import { createFileRoute } from '@tanstack/react-router'

import { AppPage, screenSearch } from '@/components/app-page'
import { APPS } from '@/lib/apps'
import { headFor, SITE } from '@/lib/site'

// The front page opens on the first app on the shelf.
const first = APPS[0]

export const Route = createFileRoute('/')({
  validateSearch: screenSearch,
  head: () =>
    headFor({
      title: `${SITE.name}: ${SITE.claim.replace(/\.$/, '').toLowerCase()}`,
      description: SITE.description,
      path: '/',
      image: `${first.screens[0].base}-${first.screens[0].widths[0]}.webp`,
    }),
  component: Home,
})

function Home() {
  const { screen } = Route.useSearch()
  return <AppPage app={first} screen={screen} />
}
