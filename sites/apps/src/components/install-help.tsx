import { APPS } from '@/lib/apps'
import { listed } from '@/lib/site'

/** What the first run looks like, and when the apps go online. Said before it's met. */
export function InstallHelp() {
  const noted = APPS.filter((app) => app.privacy)
  const without = APPS.filter((app) => !app.privacy)
  return (
    <div className="mx-auto grid w-full max-w-[84rem] gap-x-16 gap-y-14 px-5 pt-20 pb-24 sm:px-8 lg:grid-cols-2 lg:pt-28">
      <section aria-labelledby="before-you-install">
        <h2 id="before-you-install" className="text-2xl font-semibold tracking-[-0.02em]">
          Before you install
        </h2>
        <p className="mt-3 max-w-[60ch] text-pretty text-muted-foreground">
          These apps aren’t signed with a paid certificate, so your computer stops and asks the
          first time you open one. If you trust the app, this is how to go on.
        </p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <Steps
            system="On Windows"
            steps={[
              <>
                Run the installer you downloaded. It ends in <code>-setup.exe</code>.
              </>,
              <>
                If Windows says it protected your PC, choose <b>More info</b>.
              </>,
              <>
                Choose <b>Run anyway</b>.
              </>,
            ]}
          />
          <Steps
            system="On a Mac"
            steps={[
              <>
                Open the <code>.dmg</code> and drag the app to Applications.
              </>,
              <>Open the app once. macOS will refuse.</>,
              <>
                Go to <b>System Settings</b>, then <b>Privacy &amp; Security</b>, and choose{' '}
                <b>Open Anyway</b>.
              </>,
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="what-stays">
        <h2 id="what-stays" className="text-2xl font-semibold tracking-[-0.02em]">
          What stays on your computer
        </h2>
        <div className="mt-3 max-w-[60ch] space-y-4 text-pretty text-muted-foreground">
          <p>
            None of these apps needs an account.{' '}
            <span className="text-foreground">
              {listed(noted.map((app) => app.name))} collect nothing about you or your computer
            </span>
            : your messages, your music and what your PC is doing stay where they are.
          </p>
          <p>
            Those three check GitHub for an update, which tells GitHub your IP address and which app
            you use. Beyond that they go online only when you ask: ROCI opens a web search from its
            Startup page when you click it, and Tycho looks up an album’s details once you’ve said
            it may.
          </p>
          <p>
            Each of them says exactly when it goes online:{' '}
            {noted.map((app, index) => (
              <span key={app.slug}>
                {index > 0 && (index === noted.length - 1 ? ' and ' : ', ')}
                <a
                  href={app.privacy}
                  className="text-foreground underline decoration-input transition-colors hover:decoration-foreground"
                >
                  {app.name}
                </a>
              </span>
            ))}
            . {listed(without.map((app) => app.name))} {without.length === 1 ? 'has' : 'have'} no
            such note yet, so this page makes no promise for {without.length === 1 ? 'it' : 'them'}.
          </p>
        </div>
      </section>
    </div>
  )
}

function Steps({ system, steps }: { system: string; steps: React.ReactNode[] }) {
  return (
    <div>
      <h3 className="font-sans text-base font-semibold">{system}</h3>
      <ol className="mt-3 space-y-2.5 text-[0.95rem] text-muted-foreground [counter-reset:step] [&_b]:font-medium [&_b]:text-foreground [&_code]:text-foreground">
        {steps.map((step, index) => (
          // The steps are fixed and never reorder, so their place is their key.
          <li key={index} className="flex gap-3 [counter-increment:step]">
            <span
              aria-hidden
              className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium text-foreground tabular-nums before:content-[counter(step)]"
            />
            <span className="text-pretty">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
