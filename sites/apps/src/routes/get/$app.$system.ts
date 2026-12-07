import { createFileRoute } from '@tanstack/react-router'

import { findApp, installerUrl, isSystem, SYSTEMS } from '@/lib/apps'
import { latestVersion } from '@/lib/releases'

// `/get/tycho/windows` sends the visitor to the newest installer, so a link to it never goes
// out of date. When the version can't be found, it sends them to the releases page instead.
export const Route = createFileRoute('/get/$app/$system')({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const app = findApp(params.app)
        if (!app || !isSystem(params.system)) return new Response('Not found', { status: 404 })

        const to = installerUrl(app, params.system, await latestVersion(app))
        if (!to) {
          return new Response(`${app.name} isn't made for ${SYSTEMS[params.system].name}.`, {
            status: 404,
          })
        }
        return new Response(null, {
          status: 302,
          headers: { location: to, 'cache-control': 'no-store' },
        })
      },
    },
  },
})
