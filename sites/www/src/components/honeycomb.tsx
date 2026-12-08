/**
 * Honeycomb home layout -- hex-shaped glass cells interlocked into a hive.
 *
 * This file is the module's public interface. Cell presentation, content,
 * drawers, and responsive formation mechanics live in focused implementation
 * modules under `./honeycomb`.
 */
import { useNavigate, useSearch } from '@tanstack/react-router'
import { lazy, Suspense, useEffect, useState } from 'react'

import { otherProjects, type Project, projects, siteProject } from '@/lib/projects'
import { loadStars } from '@/lib/repo-stars'

import { FEATURED_HUES, HoneycombCell, OTHER_HUE, SITE_HUE } from './honeycomb/cells'
import { type GlowHues, HoneycombLayout } from './honeycomb/layout'

// The drawers (and Base UI's drawer with them) load in their own chunk. Nothing
// needs them until a cell is clicked or a `?p=` link opens one.
const loadDrawers = () => import('./honeycomb/drawers')
const OtherProjectsDrawer = lazy(() =>
  loadDrawers().then((module) => ({ default: module.OtherProjectsDrawer })),
)
const ProjectDetailDrawer = lazy(() =>
  loadDrawers().then((module) => ({ default: module.ProjectDetailDrawer })),
)

// Project cells cast a soft glow of their color onto the background.
const glowHues: GlowHues = {
  recipes: FEATURED_HUES[0],
  page: FEATURED_HUES[1],
  garden: FEATURED_HUES[2],
  other: OTHER_HUE,
}

interface FeaturedEntry {
  project: Project
  hue: number
  /** Element that opened the drawer and gets focus back when it closes. */
  triggerId: string
}

// Every project is reachable through `?p=<slug>`. Featured cells open their own
// detail drawer; the rest open the "other projects" list with that project expanded.
const featured: FeaturedEntry[] = projects
  .filter((project) => project.slug)
  .map((project, index) => ({
    project,
    hue: FEATURED_HUES[index] ?? OTHER_HUE,
    triggerId: `project-${project.slug}`,
  }))
const otherSlugs = new Set(otherProjects.map((project) => project.slug))

export function Honeycomb() {
  const [siteDrawerOpen, setSiteDrawerOpen] = useState(false)
  const [otherOpen, setOtherOpen] = useState(false)
  const navigate = useNavigate({ from: '/' })
  const { p } = useSearch({ from: '/' })

  const selected = p ? featured.find((entry) => entry.project.slug === p) : undefined
  // Keep showing the last project while its drawer animates closed, and keep
  // `triggerId` controlled (never back to undefined) so focus returns to it.
  const [lastSelected, setLastSelected] = useState(selected)
  if (selected && selected !== lastSelected) {
    setLastSelected(selected)
  }
  const shown = selected ?? lastSelected

  const expandedOther = p && otherSlugs.has(p) ? p : null
  const otherShown = otherOpen || expandedOther !== null
  // Likewise keep the expanded project open while the list animates closed.
  const [lastExpanded, setLastExpanded] = useState(expandedOther)
  if (expandedOther !== null && expandedOther !== lastExpanded) {
    setLastExpanded(expandedOther)
  }

  // Mount the drawers the first time one is wanted, then keep them mounted so
  // they can animate closed.
  const [drawersMounted, setDrawersMounted] = useState(false)
  if (!drawersMounted && (siteDrawerOpen || otherShown || selected)) {
    setDrawersMounted(true)
  }

  const setProjectParam = (slug: string | null, replace = false) => {
    void navigate({ search: (previous) => ({ ...previous, p: slug ?? undefined }), replace })
  }
  // Expanding or collapsing replaces the history entry, so Back leaves the list
  // instead of stepping through every project that was opened in it.
  const expandOther = (slug: string | null) => {
    setOtherOpen(true)
    setLastExpanded(slug)
    setProjectParam(slug, true)
  }
  const setOtherDrawer = (open: boolean) => {
    setOtherOpen(open)
    if (!open && expandedOther) {
      setProjectParam(null, true)
    }
  }

  // Fetch the drawer chunk and the repos' stars once the page is idle, so the first click is
  // instant and its buttons don't grow a count as they appear.
  useEffect(() => {
    const prefetch = () => {
      void loadDrawers()
      void loadStars()
    }
    if (typeof requestIdleCallback === 'function') {
      const handle = requestIdleCallback(prefetch)
      return () => cancelIdleCallback(handle)
    }
    const timeout = setTimeout(prefetch, 2000)
    return () => clearTimeout(timeout)
  }, [])

  // Remove stale deep links so renamed or mistyped project slugs do not linger.
  useEffect(() => {
    if (p && !selected && !expandedOther) {
      void navigate({
        search: (previous) => ({ ...previous, p: undefined }),
        replace: true,
      })
    }
  }, [p, selected, expandedOther, navigate])

  return (
    <>
      <HoneycombLayout
        glowHues={glowHues}
        renderCell={(id, entrance) => (
          <HoneycombCell
            key={id}
            id={id}
            entrance={entrance}
            onSelectProject={(slug) => setProjectParam(slug)}
            onSelectSite={() => setSiteDrawerOpen(true)}
            onSelectOther={() => setOtherOpen(true)}
          />
        )}
      />
      {drawersMounted && (
        <Suspense fallback={null}>
          <OtherProjectsDrawer
            hue={OTHER_HUE}
            open={otherShown}
            onOpenChange={setOtherDrawer}
            expanded={otherShown ? expandedOther : lastExpanded}
            onExpandedChange={expandOther}
          />
          <ProjectDetailDrawer
            project={shown?.project ?? null}
            hue={shown?.hue ?? OTHER_HUE}
            open={selected !== undefined}
            onClose={() => setProjectParam(null)}
            triggerId={shown?.triggerId ?? null}
          />
          <ProjectDetailDrawer
            project={siteProject}
            hue={SITE_HUE}
            open={siteDrawerOpen}
            onClose={() => setSiteDrawerOpen(false)}
            triggerId="site-about"
          />
        </Suspense>
      )}
    </>
  )
}
