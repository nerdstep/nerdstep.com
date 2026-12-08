# nerdstep.com

This is my personal corner of the web. I'm Justin, a software engineer in the San Francisco Bay Area, and this is where I show off the things I build, mostly the mostly.* family of local-first apps and the open source that grew out of them.

**[nerdstep.com](https://nerdstep.com)**

![The nerdstep.com honeycomb on a charcoal background, with cells for Mostly Recipes, Mostly Page, Mostly Garden, open source projects, and me](sites/www/public/img/hotlink-ok/nerdstep-screenshot.jpg)

## The idea

I wanted something more fun than a résumé page, so the home page is a honeycomb. Every project gets its own glass cell, and the background grid is drawn on the same lattice, so the whole thing reads as one hive with the projects lit up inside it. Each project has its own color, and those are the only colors on the page. Hover a cell and its rim lights up. Little particles wander along the channels between the cells.

Click a project and a drawer slides in with a screenshot, a short write-up, and links to the live app or the repo. Every project has its own link too, like [nerdstep.com/?p=mostly-recipes](https://nerdstep.com/?p=mostly-recipes).

The design details are documented in [DESIGN.md](sites/www/DESIGN.md).

## How it's built

It runs on the same stack as my mostly.* apps.

- [TanStack Start](https://tanstack.com/start) and React 19, with the React Compiler (via `oxc-transform-react`)
- [Cloudflare Workers](https://workers.cloudflare.com) for hosting
- Tailwind CSS v4 and [Base UI](https://base-ui.com), in the shadcn base-nova style
- [Motion](https://motion.dev) for the entrance animation, and plain CSS and SVG for the rest
- Manrope for every bit of text
- Bun, oxfmt, and oxlint for tooling

## Running it

The repo is a Bun workspace, with each site in its own folder under `sites/` and the code they share under `packages/`:

| Folder | Site | What it is |
| --- | --- | --- |
| `sites/www` | [nerdstep.com](https://nerdstep.com) | This one, the honeycomb |
| `sites/apps` | [apps.nerdstep.com](https://apps.nerdstep.com) | My desktop apps and their downloads. It has its own [README](sites/apps/README.md) |
| `packages/github` | | Stars on GitHub, asked for by each site's Worker at most once an hour per repo, and shown from 10 up |

```sh
bun install
bun run dev          # nerdstep.com at http://localhost:3100
bun run dev:apps     # apps.nerdstep.com at http://localhost:3101
bun run lint         # every site and package
bun run test         # the same, where there are tests
bun run deploy       # lints, builds and deploys sites/www
bun run deploy:apps  # the same for sites/apps, with its tests
```

CI in [.github/workflows/ci.yml](.github/workflows/ci.yml) lints, tests and builds every site a pull request touches, along with the shared packages, and a push to `main` also deploys them to Cloudflare. A change to the root `package.json`, `bun.lock`, anything under `packages/` or the workflow runs both sites. You can redeploy one site, or both, from main with the workflow's manual run.

Both sites send the same security headers, set in each one's `src/start.ts` from its `src/lib/headers.ts`. The two copies differ only in what each page needs to load, so a change to one usually belongs in the other.

## License

The code is MIT licensed (see [LICENSE](LICENSE)), so feel free to borrow from it.

The art and branding are mine, though. That covers the nerdstep name, logo, and NS mark (and the favicons and app icons made from it), my photos, the project icons and screenshots, and the social card. Those are © Justin Williams, all rights reserved, so please don't reuse them. Manrope is used under the SIL Open Font License, and any third-party logos belong to their owners.
