// GitHub repos and their stars, as both sites show them. Safe anywhere: nothing here asks
// GitHub. The asking is in `worker.ts`.
import { isNumber, isPlainObject } from 'es-toolkit'

// Below this a count says "nobody uses it" to someone who doesn't know GitHub, so it's left out.
export const STARS_WORTH_SHOWING = 10

/** How long to wait for GitHub, in milliseconds, so a slow GitHub can't hold a page up. */
export const GITHUB_WAIT = 4000

const REPO_URL = /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/?$/

/** The `owner/name` of a GitHub repo's address, or null for any other address. */
export function repoAt(url: string | undefined): string | null {
  return url ? (REPO_URL.exec(url)?.[1] ?? null) : null
}

/** The star count in GitHub's answer about a repo, or null if it doesn't hold one. */
export function starsIn(text: string): number | null {
  let repo: unknown
  try {
    repo = JSON.parse(text)
  } catch {
    return null
  }
  if (!isPlainObject(repo)) return null
  const stars: unknown = repo.stargazers_count
  return isNumber(stars) && Number.isInteger(stars) && stars >= 0 ? stars : null
}

/** A count as a button has room for it: 950, 1.2K, 34K. */
export function compact(count: number): string {
  return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(
    count,
  )
}
