// Asks GitHub how many stars a repo has. Server only: it runs in a Worker.
//
// GitHub's API answers an address only 60 times an hour, and a Worker shares its addresses
// with every other Worker. So an answer is asked for again only after an hour, and when GitHub
// refuses, the last answer stands. Pass a token and the Worker has an allowance of its own.
import { isNull, isNumber, isPlainObject } from 'es-toolkit'

import { GITHUB_WAIT, starsIn } from './index'

const MINUTE = 60_000
/** How long before GitHub is asked again, in milliseconds. Sooner when it has never answered. */
const ASK_AGAIN_AFTER = { known: 60 * MINUTE, unknown: 10 * MINUTE }
/** How long the last answer is kept to fall back on, in seconds. */
const KEPT_FOR = 7 * 24 * 60 * 60

export interface Asker {
  /** The site asking, such as `nerdstep.com`. GitHub sees it, and it keeps each site's answers apart. */
  site: string
  /** A GitHub token, for an allowance of the site's own. */
  token?: string
}

interface Kept {
  stars: number | null
  askedAt: number
}

/** A kept answer, if the cache holds one in this shape. An older shape counts as none. */
function keptIn(value: unknown): Kept | null {
  if (!isPlainObject(value)) return null
  const stars: unknown = value.stars
  const askedAt: unknown = value.askedAt
  if (!isNumber(askedAt) || !(isNull(stars) || isNumber(stars))) return null
  return { stars, askedAt }
}

/** A Worker's own cache, which the browser's `CacheStorage` doesn't have. */
export function workerCache(): Cache | null {
  return 'default' in caches && caches.default instanceof Cache ? caches.default : null
}

/** A repo's stars, `null` where GitHub hasn't said. */
export async function starsOf(repo: string, asker: Asker): Promise<number | null> {
  const key = new Request(`https://${asker.site}/stars/${repo}`)
  const cache = workerCache()
  const kept = await cache?.match(key)
  const last = kept ? keptIn(await kept.json()) : null
  if (last) {
    const wait = isNull(last.stars) ? ASK_AGAIN_AFTER.unknown : ASK_AGAIN_AFTER.known
    if (Date.now() - last.askedAt < wait) return last.stars
  }

  const stars = (await lookUp(repo, asker)) ?? last?.stars ?? null
  const answer: Kept = { stars, askedAt: Date.now() }
  await cache?.put(
    key,
    Response.json(answer, { headers: { 'cache-control': `max-age=${KEPT_FOR}` } }),
  )
  return answer.stars
}

/** Each repo's stars by `owner/name`, `null` where GitHub hasn't said. */
export async function allStars(
  repos: readonly string[],
  asker: Asker,
): Promise<Record<string, number | null>> {
  const found = await Promise.all(
    repos.map(async (repo) => [repo, await starsOf(repo, asker)] as const),
  )
  return Object.fromEntries(found)
}

async function lookUp(repo: string, { site, token }: Asker): Promise<number | null> {
  try {
    const answer = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: {
        accept: 'application/vnd.github+json',
        'user-agent': site,
        ...(token && { authorization: `Bearer ${token}` }),
      },
      signal: AbortSignal.timeout(GITHUB_WAIT),
    })
    return answer.ok ? starsIn(await answer.text()) : null
  } catch {
    return null
  }
}
