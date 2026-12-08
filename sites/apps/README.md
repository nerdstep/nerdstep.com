# apps.nerdstep.com

One page for my desktop apps: what each one is, what it looks like, and its current installer.

**[apps.nerdstep.com](https://apps.nerdstep.com)**

It wears the apps' own look. The theme, the fonts and the button come from [Medina](https://github.com/nerdstep/medina), the core that ROCI, Tightbeam and Tycho are built on, at the tag named in `package.json`.

## How it works

- **The apps** are a list in [`src/lib/apps.ts`](src/lib/apps.ts). Adding one is adding an entry there, plus its icon and screenshots in `public/img/apps/`. An app needn't be built on Medina.
- **Each app has its own address,** such as `/tycho`, and each of its screenshots too: `/tycho?screen=albums`.
- **Download links never go out of date.** `/get/tycho/windows` redirects to the newest installer. The Worker reads the version from a small file that every release carries (`releases/latest/download/latest.json` on GitHub), and keeps the answer for ten minutes. That address isn't part of GitHub's API, so it isn't held to the API's hourly limit. If the version can't be found, the link goes to the app's releases page instead. GitHub gets four seconds to answer, so a slow GitHub can't hold the page up.
- **The visitor's own system comes first** on the download buttons. The Worker reads it from the browser's user agent.
- **Each app shows its stars on GitHub.** This one does ask GitHub's API, which answers an address 60 times an hour, and a Worker shares its addresses with others. So the Worker asks at most once an hour for each app and falls back on the last answer when GitHub refuses. To give it an allowance of its own, set a token as a secret: `bunx wrangler secret put GITHUB_TOKEN`. A fine-grained token with no permissions is enough, since the repos are public. To use one while developing, put `GITHUB_TOKEN=…` in a `.dev.vars` file in this folder, which git ignores.
- **Every answer from the Worker carries security headers,** set in [`src/start.ts`](src/start.ts) from [`src/lib/headers.ts`](src/lib/headers.ts). The page may load only the site's own files, a script written into the page runs only with that request's nonce, and no other site can put the page in a frame. Something new that loads from elsewhere, such as a font or a picture on another address, has to be allowed there first. Files in `public/` are served without the Worker and don't carry these headers.

## Running it

From the repo's root:

```sh
bun install
bun run dev:apps     # http://localhost:3101
bun run deploy:apps  # lints, tests, builds and deploys
```

Or `bun run dev`, `bun run lint` and `bun run test` in this folder.

## Screenshots

ROCI's, Tightbeam's and Tycho's screenshots are taken from each app's UI running in a browser with a stand-in for its data. ROCI's and Tightbeam's data is made up. Tycho's shows real albums, artists and covers with a made-up listening history. Tightbeam's title bars are drawn, as is the sky behind its windows: its picture of two computers is two copies of its UI on that sky, and `tightbeam-sky` is the sky alone, which the stage puts behind its other screenshots. The desktop widgets (`<app>-widget` and `desktop-widgets`) are drawn by each app's own code, off screen, with made-up values and for Tycho a real song and cover, then placed on a drawn wallpaper. They're WebP at two widths, named `<name>-<width>.webp`.
