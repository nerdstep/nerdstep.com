import { getRouteApi } from '@tanstack/react-router'
import { isString } from 'es-toolkit'

import { type App, screenOf } from '@/lib/apps'
import { SITE } from '@/lib/site'

import { FirstRun, WhatStays } from './install-help'
import { Shelf } from './shelf'
import { Stage } from './stage'
import { Widgets } from './widgets'

const root = getRouteApi('__root__')

/**
 * The page for one app: the claim, the shelf with that app chosen and its stage, then the
 * widgets, what the first run looks like and what stays on the computer. The download carries
 * its own note about the warning, so the warning is met there first.
 */
export function AppPage({ app, screen }: { app: App; screen: string | undefined }) {
  const visit = root.useLoaderData()
  return (
    <>
      <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8">
        {/* On a wide screen the claim is one line, with the line under it set off to the right. */}
        <div className="pt-8 pb-9 lg:pt-6 lg:pb-8 xl:flex xl:items-end xl:justify-between xl:gap-12">
          <h1 className="max-w-[20ch] text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.025em] text-balance lg:max-w-none xl:text-[min(4vw,3.5rem)] xl:whitespace-nowrap">
            {SITE.claim}
          </h1>
          <p className="mt-4 max-w-[52ch] text-lg text-pretty text-muted-foreground xl:mt-0 xl:max-w-[44ch] xl:pb-1.5 xl:text-right xl:text-base xl:text-balance">
            {SITE.promise}
          </p>
        </div>
        <Shelf current={app} />
        <Stage app={app} screen={screenOf(app, screen)} visit={visit} />
      </div>
      <Widgets />
      <FirstRun app={app} visit={visit} />
      <WhatStays />
    </>
  )
}

/** The `screen` in a link: `/tycho?screen=albums`. */
export function screenSearch(search: Record<string, unknown>): { screen?: string } {
  return isString(search.screen) ? { screen: search.screen } : {}
}
