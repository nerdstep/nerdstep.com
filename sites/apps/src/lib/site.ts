import { APPS } from './apps'

/** "A, B and C", as the rest of the page writes a list. */
export function listed(names: string[], last = 'and'): string {
  return names.length < 2
    ? names.join('')
    : `${names.slice(0, -1).join(', ')} ${last} ${names.at(-1)}`
}

export const SITE = {
  name: 'nerdstep apps',
  url: 'https://apps.nerdstep.com',
  claim: 'Small apps that keep to themselves.',
  title: 'nerdstep apps: small desktop apps that keep to themselves',
  promise:
    'Free desktop apps with no account, no ads and nothing collected about you. Their code is on GitHub for anyone to read.',
  description: `${listed(APPS.map((app) => app.name))}: free desktop apps for Windows and Mac, with no account, no ads and nothing collected about you.`,
  home: 'https://nerdstep.com',
  github: 'https://github.com/nerdstep',
}

/** The tags for a page's `<head>`: its title, its description and how it looks when shared. */
export function headFor(page: { title: string; description: string; path: string; image: string }) {
  const url = SITE.url + page.path
  const image = SITE.url + page.image
  return {
    meta: [
      { title: page.title },
      { name: 'description', content: page.description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: SITE.name },
      { property: 'og:title', content: page.title },
      { property: 'og:description', content: page.description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
