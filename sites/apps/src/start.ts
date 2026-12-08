import { createCsrfMiddleware, createMiddleware, createStart } from '@tanstack/react-start'
import { setResponseHeaders } from '@tanstack/react-start/server'

import { newNonce, securityHeaders } from '@/lib/headers'

// Every answer carries the security headers. The nonce goes to the router too (`router.tsx`),
// which puts it on the scripts it writes into the page.
const secure = createMiddleware().server(({ next }) => {
  const nonce = newNonce()
  setResponseHeaders(securityHeaders(nonce))
  return next({ context: { nonce } })
})

// Start checks that a server function is called from this site only when there's no file like
// this one. With it, the check has to be named.
const sameSite = createCsrfMiddleware({ filter: (request) => request.handlerType === 'serverFn' })

export const startInstance = createStart(() => ({ requestMiddleware: [secure, sameSite] }))
