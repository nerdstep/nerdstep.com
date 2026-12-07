import { createServerFn } from '@tanstack/react-start'
import { getRequestHeader } from '@tanstack/react-start/server'

import { visitorFrom } from './apps'
import { latestVersions } from './releases'
import { allStars } from './stars'

/**
 * What the page needs to know about this visit: each app's newest version and its stars on
 * GitHub, and what the visitor is on, so the download for their system can come first.
 */
export const getVisit = createServerFn({ method: 'GET' }).handler(async () => {
  const [versions, stars] = await Promise.all([latestVersions(), allStars()])
  return { versions, stars, on: visitorFrom(getRequestHeader('user-agent')) }
})

export type Visit = Awaited<ReturnType<typeof getVisit>>
