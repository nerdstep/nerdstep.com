export const SITE = {
  name: 'Apps by nerdstep',
  url: 'https://apps.nerdstep.com',
  claim: 'Small apps that stay on your computer.',
  description:
    'Desktop apps by Justin Williams for Windows and macOS. Free to use, with their source on GitHub, and none of them needs an account.',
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

/** "A, B and C", as the rest of the page writes a list. */
export function listed(names: string[]): string {
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`
}
