// Finds each app's newest version. Server only: it runs in the Worker.
//
// Every release on GitHub carries a small file that names its version, and
// `releases/latest/download/<file>` always answers with the newest one. That address isn't
// part of GitHub's API, so it isn't held to the API's hourly limit, which a Worker shares
// with every other Worker on the same addresses.
import { type App, APPS, versionIn } from './apps'

/** How long an answer is kept, in seconds. A failed lookup is tried again sooner. */
const KEPT_FOR = { found: 600, missing: 60 }

const keyFor = (app: App) => new Request(`https://apps.nerdstep.com/latest-version/${app.slug}`)

export async function latestVersion(app: App): Promise<string | null> {
  const cache = workerCache()
  const kept = await cache?.match(keyFor(app))
  if (kept) return (await kept.json<Kept>()).version

  const version = await lookUp(app)
  const answer: Kept = { version }
  await cache?.put(
    keyFor(app),
    Response.json(answer, {
      headers: { 'cache-control': `max-age=${version ? KEPT_FOR.found : KEPT_FOR.missing}` },
    }),
  )
  return version
}

interface Kept {
  version: string | null
}

/**
 * How long GitHub gets to answer, in milliseconds. The page and the download links wait on
 * these lookups when nothing is kept, so a slow GitHub is treated as no answer.
 */
export const GITHUB_WAIT = 4000

/** A Worker's own cache, which the browser's `CacheStorage` doesn't have. */
export function workerCache(): Cache | null {
  return 'default' in caches && caches.default instanceof Cache ? caches.default : null
}

async function lookUp(app: App): Promise<string | null> {
  try {
    const answer = await fetch(
      `https://github.com/${app.repo}/releases/latest/download/${app.versionFile}`,
      { headers: { 'user-agent': 'apps.nerdstep.com' }, signal: AbortSignal.timeout(GITHUB_WAIT) },
    )
    return answer.ok ? versionIn(await answer.text()) : null
  } catch {
    return null
  }
}

/** Every app's newest version by slug, `null` where it couldn't be found. */
export async function latestVersions(): Promise<Record<string, string | null>> {
  const found = await Promise.all(
    APPS.map(async (app) => [app.slug, await latestVersion(app)] as const),
  )
  return Object.fromEntries(found)
}
