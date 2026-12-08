import { createServerFn } from '@tanstack/react-start'

import { allStars } from './stars'

/** Every project repo's stars on GitHub, by `owner/name`. */
export const getStars = createServerFn({ method: 'GET' }).handler(() => allStars())

export type Stars = Awaited<ReturnType<typeof getStars>>

let asked: Promise<Stars> | null = null

/**
 * Asks the Worker for every repo's stars, once a page. Nothing on the server waits for it: the
 * drawers that show stars open in the browser. A failed ask means no counts, not an error.
 */
export function loadStars(): Promise<Stars> {
  asked ??= getStars().catch(() => ({}))
  return asked
}
