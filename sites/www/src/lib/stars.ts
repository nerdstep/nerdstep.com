// Finds how many stars each project's repo has on GitHub. Server only: it runs in the Worker.
// The asking, and how often, is in `@nerdstep/github/worker`. Give the Worker a
// `GITHUB_TOKEN` secret and it has an allowance of its own.
import { repoAt } from '@nerdstep/github'
import { allStars as starsOfRepos } from '@nerdstep/github/worker'
import { env } from 'cloudflare:workers'
import { isNotNil, isString } from 'es-toolkit'

import { otherProjects, projects, siteProject } from './projects'

/** Every repo a project links to, once each. */
const REPOS = [
  ...new Set(
    [siteProject, ...projects, ...otherProjects]
      .flatMap((project) => [repoAt(project.url), repoAt(project.repo)])
      .filter(isNotNil),
  ),
]

/** Every repo's stars by `owner/name`, `null` where GitHub hasn't said. */
export function allStars(): Promise<Record<string, number | null>> {
  const token = 'GITHUB_TOKEN' in env && isString(env.GITHUB_TOKEN) ? env.GITHUB_TOKEN : undefined
  return starsOfRepos(REPOS, { site: 'nerdstep.com', token })
}
