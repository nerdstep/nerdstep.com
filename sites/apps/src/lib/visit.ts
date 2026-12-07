import { createServerFn } from '@tanstack/react-start'
import { getRequestHeader } from '@tanstack/react-start/server'

import { visitorFrom } from './apps'
import { latestVersions } from './releases'

/**
 * What the page needs to know about this visit: each app's newest version, and what the
 * visitor is on, so the download for their system can come first.
 */
export const getVisit = createServerFn({ method: 'GET' }).handler(async () => ({
  versions: await latestVersions(),
  on: visitorFrom(getRequestHeader('user-agent')),
}))

export type Visit = Awaited<ReturnType<typeof getVisit>>
