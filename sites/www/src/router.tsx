import { createRouter } from '@tanstack/react-router'
import { getGlobalStartContext } from '@tanstack/react-start'

import { NotFound } from './components/not-found'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultNotFoundComponent: () => <NotFound />,
    // This request's nonce, from `start.ts`, for the scripts the router writes into the page.
    // In the browser there's no request, and the router reads the nonce back from the page.
    ssr: { nonce: getGlobalStartContext()?.nonce },
  })

  return router
}
