import { APPS } from '@/lib/apps'
import { listed, SITE } from '@/lib/site'

export function SiteFooter() {
  const licensed = APPS.filter((app) => app.privacy).map((app) => app.name)
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-[84rem] flex-col gap-2 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          Made by{' '}
          <a
            href={SITE.home}
            className="text-foreground underline decoration-input transition-colors hover:decoration-foreground"
          >
            Justin Williams
          </a>
          . The screenshots show made-up data.
        </p>
        <p>{listed(licensed)} are under the MIT license.</p>
      </div>
    </footer>
  )
}
