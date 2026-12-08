import { compact, STARS_WORTH_SHOWING } from '@nerdstep/github'
import { IconStar } from '@tabler/icons-react'
import { isBrowser } from 'es-toolkit'
import { Suspense, use } from 'react'

import { loadStars } from '@/lib/repo-stars'
import { cn } from '@/lib/utils'

interface StarCountProps {
  /** The repo as `owner/name`. */
  repo: string
  className?: string
}

function Count({ repo, className }: StarCountProps) {
  // The server renders none, so a Worker never holds one page's answer for the next.
  const stars = isBrowser() ? use(loadStars())[repo] : null
  if (!stars || stars < STARS_WORTH_SHOWING) {
    return null
  }
  return (
    <span className={cn('flex items-center gap-1 border-l pl-2 tabular-nums', className)}>
      <span className="sr-only">, </span>
      <IconStar aria-hidden className="size-3.5" />
      {compact(stars)}
      <span className="sr-only">{stars === 1 ? ' star' : ' stars'}</span>
    </span>
  )
}

/** A repo's stars on GitHub, for inside a link to it, once there are enough to mean something. */
export function StarCount(props: StarCountProps) {
  return (
    <Suspense fallback={null}>
      <Count {...props} />
    </Suspense>
  )
}
