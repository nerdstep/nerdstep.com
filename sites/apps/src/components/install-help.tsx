import { APPS } from '@/lib/apps'

/** What the first run looks like, and when the apps go online. Said before it's met. */
export function InstallHelp() {
  return (
    <div className="mx-auto grid w-full max-w-[84rem] gap-x-16 gap-y-14 px-5 pt-20 pb-24 sm:px-8 lg:grid-cols-2 lg:pt-28">
      <section aria-labelledby="first-run">
        <h2 id="first-run" className="text-2xl font-semibold tracking-[-0.02em]">
          Expect a warning the first time
        </h2>
        <p className="mt-3 max-w-[60ch] text-pretty text-muted-foreground">
          Signing an app costs money every year, and these apps are free. So Windows and macOS stop
          and warn you the first time you open one. The warning means the app is unsigned, not that
          anything was found in it. Here’s how to go on.
        </p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <Steps
            system="On Windows"
            steps={[
              <>
                Run the installer you downloaded. Its name ends in <code>-setup.exe</code>.
              </>,
              <>
                When Windows says it protected your PC, choose <b>More info</b>.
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
              <>Open the app. macOS will refuse, once.</>,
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
        <p className="mt-3 max-w-[60ch] text-pretty text-muted-foreground">
          No app here has an account to sign in to, and none collects anything about you or your
          computer. Your music, your messages and what your PC is doing stay with you. This is every
          time one of them goes online:
        </p>
        <dl className="mt-6 max-w-[60ch] space-y-3 text-[0.95rem]">
          {APPS.map((app) => (
            <div key={app.slug} className="flex gap-4">
              <dt className="w-24 shrink-0 font-medium">
                {app.privacy ? (
                  <a
                    href={app.privacy}
                    className="underline decoration-input transition-colors hover:decoration-foreground"
                  >
                    {app.name}
                  </a>
                ) : (
                  app.name
                )}
              </dt>
              <dd className="text-pretty text-muted-foreground">{app.online}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-[60ch] text-pretty text-muted-foreground">
          A version check shows GitHub your IP address and which app is asking. The code is public,
          so you can check all of this and not just trust it.
        </p>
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
