import { APPS } from '@/lib/apps'
import { listed, SITE } from '@/lib/site'

export function SiteFooter() {
  const licenses = [...new Set(APPS.map((app) => app.license))]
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
          . The albums in Tycho’s screenshots are real. Everything else in them is made up.
        </p>
        <p>
          Free and open source, under the {listed(licenses)} license{licenses.length > 1 && 's'}.
        </p>
      </div>
    </footer>
  )
}
