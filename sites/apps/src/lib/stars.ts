// Finds how many stars each app's repo has on GitHub. Server only: it runs in the Worker.
// The asking, and how often, is in `@nerdstep/github/worker`. Give the Worker a
// `GITHUB_TOKEN` secret and it has an allowance of its own.
import { allStars as starsOfRepos } from '@nerdstep/github/worker'
import { env } from 'cloudflare:workers'
import { isString } from 'es-toolkit'

import { APPS } from './apps'

/** Every app's stars by slug, `null` where GitHub hasn't said. */
export async function allStars(): Promise<Record<string, number | null>> {
  const token = 'GITHUB_TOKEN' in env && isString(env.GITHUB_TOKEN) ? env.GITHUB_TOKEN : undefined
  const byRepo = await starsOfRepos(
    APPS.map((app) => app.repo),
    { site: 'apps.nerdstep.com', token },
  )
  return Object.fromEntries(APPS.map((app) => [app.slug, byRepo[app.repo] ?? null]))
}
