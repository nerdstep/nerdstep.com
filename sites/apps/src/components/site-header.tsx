import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'

import { SITE } from '@/lib/site'

export function SiteHeader() {
  return (
    <header className="mx-auto flex h-14 w-full max-w-[84rem] items-center justify-between px-5 sm:px-8">
      <Link
        to="/{-$app}"
        params={{ app: undefined }}
        className="flex items-center gap-2.5 rounded-md font-heading text-base whitespace-nowrap sm:text-lg"
      >
        {/* The mark is drawn in white, so it's turned dark on a light page. */}
        <img
          src="/img/nerdstep-icon.svg"
          alt=""
          width={20}
          height={22}
          className="h-[22px] w-5 invert dark:invert-0"
        />
        <span>
          <span className="font-semibold">nerdstep</span>{' '}
          <span className="text-muted-foreground">apps</span>
        </span>
      </Link>
      <nav
        aria-label="Elsewhere"
        className="flex items-center gap-4 text-sm whitespace-nowrap text-muted-foreground sm:gap-5"
      >
        {/* A phone has no room for both. The footer has this one too. */}
        <span className="hidden sm:contents">
          <OutLink href={SITE.home}>nerdstep.com</OutLink>
        </span>
        <OutLink href={SITE.github}>GitHub</OutLink>
      </nav>
    </header>
  )
}

function OutLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-1 rounded-sm transition-colors hover:text-foreground"
    >
      {children}
      <ArrowUpRight
        aria-hidden
        className="size-3.5 transition-transform duration-200 ease-settle group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  )
}
