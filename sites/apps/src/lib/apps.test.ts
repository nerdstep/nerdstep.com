import { expect, test } from 'bun:test'

import {
  APPS,
  compact,
  findApp,
  installerUrl,
  isSystem,
  leadFor,
  releasesPage,
  screenOf,
  starsIn,
  systemsOf,
  versionIn,
  visitorFrom,
} from './apps'

const app = (slug: string) => {
  const found = findApp(slug)
  if (!found) throw new Error(`no app called ${slug}`)
  return found
}

test('an installer named by version links to that release', () => {
  expect(installerUrl(app('tycho'), 'windows', '0.1.0')).toBe(
    'https://github.com/nerdstep/tycho/releases/download/v0.1.0/Tycho_0.1.0_x64-setup.exe',
  )
  expect(installerUrl(app('tightbeam'), 'macos', '0.9.0')).toBe(
    'https://github.com/nerdstep/tightbeam/releases/download/v0.9.0/Tightbeam_0.9.0_aarch64.dmg',
  )
})

test('without a version, the link is the releases page', () => {
  expect(installerUrl(app('roci'), 'windows', null)).toBe(releasesPage(app('roci')))
})

test('an installer whose name never changes needs no version', () => {
  expect(installerUrl(app('manifesto'), 'windows', null)).toBe(
    'https://github.com/nerdstep/manifesto/releases/latest/download/win-x64-Manifesto-Setup.zip',
  )
})

test('an app has no installer for a system it does not run on', () => {
  expect(installerUrl(app('roci'), 'macos', '0.2.1')).toBeNull()
  expect(systemsOf(app('roci'))).toEqual(['windows'])
  expect(systemsOf(app('tycho'))).toEqual(['windows', 'macos'])
})

test('a system is one the apps are made for, and not a name every object has', () => {
  expect(isSystem('windows')).toBe(true)
  expect(isSystem('macos')).toBe(true)
  for (const name of ['linux', 'toString', 'constructor', '__proto__', 'hasOwnProperty', '']) {
    expect(isSystem(name)).toBe(false)
  }
})

test('a version is read from either kind of version file', () => {
  expect(versionIn('{"version":"0.9.0","notes":"","platforms":{}}')).toBe('0.9.0')
  expect(versionIn('{"schemaVersion":1,"version":"0.7.1","platform":"win"}')).toBe('0.7.1')
})

test('anything that is not a plain version is refused, since it goes into a link', () => {
  expect(versionIn('{"version":"1.0.0/../../evil"}')).toBeNull()
  expect(versionIn('{"version":7}')).toBeNull()
  expect(versionIn('<html>Not Found</html>')).toBeNull()
})

test('every app has a slug that works in a link, and at least one installer', () => {
  for (const each of APPS) {
    expect(each.slug).toMatch(/^[a-z]+$/)
    expect(systemsOf(each).length).toBeGreaterThan(0)
  }
})

test('the visitor’s system is read from their browser, and a phone is told apart', () => {
  expect(visitorFrom('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36')).toBe(
    'windows',
  )
  expect(visitorFrom('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15')).toBe(
    'macos',
  )
  expect(visitorFrom('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)')).toBe('phone')
  expect(visitorFrom('Mozilla/5.0 (Linux; Android 15; Pixel 9)')).toBe('phone')
  expect(visitorFrom('Mozilla/5.0 (X11; Linux x86_64)')).toBeNull()
  expect(visitorFrom(undefined)).toBeNull()
})

test('a link names a screen, and an unknown one opens the first', () => {
  const tycho = app('tycho')
  expect(screenOf(tycho, 'albums').id).toBe('albums')
  expect(screenOf(tycho, 'nope')).toBe(tycho.screens[0])
  expect(screenOf(tycho, undefined)).toBe(tycho.screens[0])
})

test('every screen has a picture at each width it names', async () => {
  for (const each of APPS) {
    for (const screen of each.screens) {
      for (const width of screen.widths) {
        const file = Bun.file(`${import.meta.dir}/../../public${screen.base}-${width}.webp`)
        expect(await file.exists(), `${screen.base}-${width}.webp`).toBe(true)
      }
    }
  }
})

test('a repo’s stars are read from GitHub’s answer, and anything else is no answer', () => {
  expect(starsIn('{"name":"tycho","stargazers_count":12}')).toBe(12)
  expect(starsIn('{"message":"API rate limit exceeded"}')).toBeNull()
  expect(starsIn('{"stargazers_count":"12"}')).toBeNull()
  expect(starsIn('<html>')).toBeNull()
})

test('a count is written as short as a button needs it', () => {
  expect(compact(2)).toBe('2')
  expect(compact(950)).toBe('950')
  expect(compact(1234)).toBe('1.2K')
})

test('the front page opens on the first app made for the visitor’s system', () => {
  expect(leadFor('windows').slug).toBe('roci')
  // ROCI is Windows-only, so a Mac gets the first app that runs on it.
  expect(leadFor('macos').slug).toBe('tightbeam')
  expect(leadFor('macos').installers.macos).toBeDefined()
  // With no system to go by, the shelf's own order.
  expect(leadFor('phone')).toBe(APPS[0])
  expect(leadFor(null)).toBe(APPS[0])
})
