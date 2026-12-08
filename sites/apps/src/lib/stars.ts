// Finds how many stars each app's repo has on GitHub. Server only: it runs in the Worker.
//
// Unlike the version lookup, this has to ask GitHub's API, which answers an address only 60
// times an hour, and a Worker shares its addresses with every other Worker. So an answer is
// asked for again only after an hour, and when GitHub refuses, the last answer stands. Give
// the Worker a `GITHUB_TOKEN` secret and it has an allowance of its own.
import { env } from 'cloudflare:workers'

import { type App, APPS, starsIn } from './apps'
import { GITHUB_WAIT, workerCache } from './releases'

const MINUTE = 60_000
/** How long before GitHub is asked again, in milliseconds. Sooner when it has never answered. */
const ASK_AGAIN_AFTER = { known: 60 * MINUTE, unknown: 10 * MINUTE }
/** How long the last answer is kept to fall back on, in seconds. */
const KEPT_FOR = 7 * 24 * 60 * 60

interface Kept {
  stars: number | null
  askedAt: number
}

const keyFor = (app: App) => new Request(`https://apps.nerdstep.com/stars/${app.slug}`)

export async function starsOf(app: App): Promise<number | null> {
  const cache = workerCache()
  const kept = await cache?.match(keyFor(app))
  const last = kept ? await kept.json<Kept>() : null
  if (last) {
    const wait = last.stars === null ? ASK_AGAIN_AFTER.unknown : ASK_AGAIN_AFTER.known
    if (Date.now() - last.askedAt < wait) return last.stars
  }

  const answer: Kept = { stars: (await lookUp(app)) ?? last?.stars ?? null, askedAt: Date.now() }
  await cache?.put(
    keyFor(app),
    Response.json(answer, { headers: { 'cache-control': `max-age=${KEPT_FOR}` } }),
  )
  return answer.stars
}

async function lookUp(app: App): Promise<number | null> {
  const token =
    'GITHUB_TOKEN' in env && typeof env.GITHUB_TOKEN === 'string' ? env.GITHUB_TOKEN : ''
  try {
    const answer = await fetch(`https://api.github.com/repos/${app.repo}`, {
      headers: {
        accept: 'application/vnd.github+json',
        'user-agent': 'apps.nerdstep.com',
        ...(token && { authorization: `Bearer ${token}` }),
      },
      signal: AbortSignal.timeout(GITHUB_WAIT),
    })
    return answer.ok ? starsIn(await answer.text()) : null
  } catch {
    return null
  }
}

/** Every app's stars by slug, `null` where GitHub hasn't said. */
export async function allStars(): Promise<Record<string, number | null>> {
  const found = await Promise.all(APPS.map(async (app) => [app.slug, await starsOf(app)] as const))
  return Object.fromEntries(found)
}
